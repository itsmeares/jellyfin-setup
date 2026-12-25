(() => {
    if (document.getElementById('mediaCleanerLeavingSoonItemMenuScript')) return;
    const script = document.createElement('script');
    script.id = 'mediaCleanerLeavingSoonItemMenuScript';
    script.type = 'module';
    script.src = new URL('./ConfigurationPage?name=MediaCleaner_LeavingSoonItemMenu_js&v=1ff722b6a577491a9821b5906928442e', document.baseURI).href;
    document.head.appendChild(script);
})();
