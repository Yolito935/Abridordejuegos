use tauri::Manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let window = app.get_webview_window("main").unwrap();
            
            // ✅ Inyectar script ANTES de que cargue la página
            window.with_webview(|webview| {
                #[cfg(target_os = "windows")]
                {
                    // Configurar WebView2 para permitir autoplay
                    unsafe {
                        use webview2_com::Microsoft::Web::WebView2::Win32::*;
                        let controller = webview.controller();
                        let settings = controller.CoreWebView2().unwrap()
                            .Settings().unwrap();
                        // Permitir autoplay
                        settings.SetIsWebMessageEnabled(true).unwrap();
                    }
                }
            }).ok();
            
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}