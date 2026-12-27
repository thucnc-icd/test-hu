package app.thucnc.pokecatch;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.browser.customtabs.CustomTabsIntent;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Mở game Poke'Catch trong WebView và chạy bảng PokeCatch Helper (chỉ đọc dữ liệu game).
 * Đăng nhập Google: mở bằng Chrome thật (Google cấm đăng nhập trong WebView), rồi nhận lại link
 * pokecatch-online.app có phiên đăng nhập. Không sửa CSP hay luật của trang game.
 */
public class MainActivity extends Activity {
    private static final String HOME = "https://pokecatch-online.app/";
    private WebView web;
    private String helperJs;
    private final Map<Integer, String> sprites = new ConcurrentHashMap<>();
    private final ExecutorService pool = Executors.newFixedThreadPool(4);

    private static boolean isGame(Uri u) {
        String h = u.getHost();
        if (h == null) return false;
        return h.equals("pokecatch-online.app") || h.endsWith(".pokecatch-online.app")
                || h.equals("pokecatchvn.xyz") || h.endsWith(".pokecatchvn.xyz");
    }

    private static boolean isLogin(Uri u) {
        String h = u.getHost();
        if (h == null) return false;
        String p = u.getPath() == null ? "" : u.getPath();
        return (h.endsWith(".supabase.co") && p.contains("/auth/v1/authorize"))
                || h.equals("accounts.google.com");
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        helperJs = buildHelper();
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true);
        web.addJavascriptInterface(new Bridge(), "PchAndroid");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (isGame(u)) return false;
                if (isLogin(u)) { openLogin(u); return true; }
                String scheme = u.getScheme();
                if ("http".equals(scheme) || "https".equals(scheme)) {
                    // trang khác (Discord, mạng xã hội…) mở bằng trình duyệt ngoài
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                    return true;
                }
                return true;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                if (url != null && isGame(Uri.parse(url))) view.evaluateJavascript(helperJs, null);
            }
        });
        if (state != null) web.restoreState(state);
        else openFrom(getIntent());
    }

    private void openFrom(Intent i) {
        Uri d = i != null ? i.getData() : null;
        if (d == null || !isGame(d)) { web.loadUrl(HOME); return; }
        String url = d.toString();
        String frag = d.getEncodedFragment();
        if (frag != null && (frag.contains("access_token") || frag.contains("error"))) {
            // Link đăng nhập trả về dạng ...app/#access_token=...: nếu trang game đang mở sẵn thì
            // WebView chỉ đổi phần # mà không tải lại, game không thấy phiên. Thêm ?pch=… để tải lại hẳn.
            String base = url.substring(0, url.indexOf('#'));
            url = base + (base.contains("?") ? "&" : "?") + "pch=" + System.currentTimeMillis() + "#" + frag;
            Toast.makeText(this, "Đang đăng nhập vào game…", Toast.LENGTH_SHORT).show();
        }
        web.loadUrl(url);
    }

    /**
     * Mở trang đăng nhập bằng app Chrome riêng (không dùng Chrome nhúng trong app, vì Chrome nhúng
     * không trả link pokecatch-online.app về lại app đã mở nó). Đăng nhập xong, Chrome mở link game
     * kèm phiên đăng nhập bằng app này (cần bật "Thêm đường liên kết" pokecatch-online.app trong Cài đặt).
     */
    private void openLogin(Uri u) {
        Toast.makeText(this, "Đăng nhập trong Chrome, xong sẽ tự quay lại app", Toast.LENGTH_LONG).show();
        Intent i = new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        for (String pkg : new String[]{"com.android.chrome", "com.chrome.beta", null}) {
            try {
                if (pkg != null) i.setPackage(pkg); else i.setPackage(null);
                startActivity(i);
                return;
            } catch (Exception ignored) { }
        }
        try { new CustomTabsIntent.Builder().build().launchUrl(this, u); } catch (Exception ignored) { }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        if (intent.getData() != null) openFrom(intent);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else moveTaskToBack(true); // giữ game chạy, không đóng app
    }

    @Override
    protected void onDestroy() {
        pool.shutdownNow();
        web.destroy();
        super.onDestroy();
    }

    /** Mã bảng Helper (assets/pch.js) + cầu nối lấy ảnh Pokémon; chạy 1 lần mỗi lần tải trang */
    private String buildHelper() {
        String code;
        try (InputStream in = getAssets().open("pch.js")) {
            code = new String(readAll(in), StandardCharsets.UTF_8);
        } catch (Exception e) {
            code = "console.error('PokeCatch Helper: thiếu pch.js')";
        }
        return "(function(){if(window.__pch)return;"
                + "var cbs={};window.__pchSpriteDone=function(id,url){(cbs[id]||[]).splice(0).forEach(function(f){f(url)});};"
                + "window.__pchSpriteFetch=function(id,cb){(cbs[id]=cbs[id]||[]).push(cb);if(cbs[id].length===1)PchAndroid.sprite(id);};"
                + "})();\n" + code;
    }

    private static byte[] readAll(InputStream in) throws java.io.IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] b = new byte[16384];
        int n;
        while ((n = in.read(b)) > 0) o.write(b, 0, n);
        return o.toByteArray();
    }

    private void deliver(int id, String url) {
        String js = "window.__pchSpriteDone&&window.__pchSpriteDone(" + id + "," + (url == null ? "null" : "'" + url + "'") + ")";
        web.post(() -> web.evaluateJavascript(js, null));
    }

    private class Bridge {
        /** Trang game chặn ảnh từ trang khác (CSP), nên app tải ảnh rồi đưa vào bảng dạng data: */
        @JavascriptInterface
        public void sprite(final int id) {
            if (id < 1 || id > 1025) { deliver(id, null); return; }
            String hit = sprites.get(id);
            if (hit != null) { deliver(id, hit); return; }
            pool.execute(() -> {
                String url = null;
                try {
                    HttpURLConnection c = (HttpURLConnection) new URL(
                            "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" + id + ".png").openConnection();
                    c.setConnectTimeout(10000);
                    c.setReadTimeout(15000);
                    if (c.getResponseCode() == 200) {
                        try (InputStream in = c.getInputStream()) {
                            url = "data:image/png;base64," + Base64.encodeToString(readAll(in), Base64.NO_WRAP);
                        }
                        sprites.put(id, url);
                    }
                    c.disconnect();
                } catch (Exception ignored) { }
                deliver(id, url);
            });
        }
    }
}
