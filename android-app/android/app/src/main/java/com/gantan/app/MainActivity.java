package com.gantan.app;

import android.os.Bundle;

import androidx.activity.OnBackPressedCallback;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(KoTtsPlugin.class);
        super.onCreate(savedInstanceState);
        // The page decides what Back does (close a sheet, go back a screen, ...); only "exit" leaves the app.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (bridge == null || bridge.getWebView() == null) { finish(); return; }
                bridge.getWebView().evaluateJavascript(
                    "(window.__androidBack?window.__androidBack():'exit')",
                    value -> { if (value != null && value.contains("exit")) finish(); });
            }
        });
    }
}
