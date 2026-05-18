/* 
Batch Rename Layers
選択レイヤーを prefix_01 形式で一括リネームする
*/

(function () {

    // パネル or ウィンドウ判定
    var win = (this instanceof Panel)
        ? this
        : new Window("palette", "Batch Rename", undefined, { resizeable: false });

    // UI構築
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];

    var prefixGroup = win.add("group");
    prefixGroup.add("statictext", undefined, "Prefix:");
    var prefixInput = prefixGroup.add("edittext", undefined, "text");
    prefixInput.characters = 10;

    var runBtn = win.add("button", undefined, "Rename");

    // ボタン処理
    runBtn.onClick = function () {

        var comp = app.project.activeItem;

        if (!(comp instanceof CompItem)) {
            alert("コンポジションを選択してください。");
            return;
        }

        var layers = comp.selectedLayers;

        if (layers.length === 0) {
            alert("レイヤーが選択されていません。");
            return;
        }

        var prefix = prefixInput.text;
        if (prefix === "") {
            alert("Prefixを入力してください。");
            return;
        }

        app.beginUndoGroup("Batch Rename Layers");

        for (var i = 0; i < layers.length; i++) {
            var num = i + 1;
            var numStr = (num < 10) ? "0" + num : num.toString();
            layers[i].name = prefix + "_" + numStr;
        }

        app.endUndoGroup();
    };

    // 表示
    if (win instanceof Window) {
        win.center();
        win.show();
    } else {
        win.layout.layout(true);
    }

})();