//ターゲットの取得
const sidbarList = document.getElementById("sidebar-list");

// 機械情報をAPIから取得して表示する関数
async function loadMachines() {

    try {
        // APIエンドポイントから機械情報を取得
        const response = await fetch('http://localhost:8080/machineList');

        // HTTPエラーが発生した場合は例外をスロー
        if (!response.ok) {
            throw new Error(`HTTPエラー: ${response.status}`)
        }

        // レスポンスをJSON形式で解析
        const machines = await response.json();

        //メインコンテンツ部分のタイトルを更新
        document.getElementById(`main-title`).textContent = `機械情報管理`;

        // 機械情報を表示する場所を取得
        const machinesList = document.getElementById(`main-content`);

        // 既存の内容をクリア
        while (machinesList.children.length > 1) {
            machinesList.removeChild(machinesList.children[1]);
        }

        //機械情報を一覧表示するためのリストグループ要素を作成
        const machinesDiv = document.createElement(`div`);
        machinesDiv.className = `list-group col-12 col-md-7 mx-auto`;
        machinesList.append(machinesDiv);

        //機械情報を追加
        machines.forEach(machine => {

            //リストグループのアイテムを格納する要素を作成
            const machineDiv = document.createElement(`div`);
            machineDiv.className = "list-group-item list-group-item-action";
            machineDiv.onclick = function () {

                // todo: 機械情報がクリックされたときの処理を実装
            }
            machinesDiv.append(machineDiv);

            //リストグループのアイテムに機械情報を表示
            const header = document.createElement('div');
            header.className = "d-flex w-100 justify-content-between";
            machineDiv.append(header);

            //機械idと機械名を表示
            const title = document.createElement('h5');
            title.className = "md-1";
            title.textContent = `${machine.machine}`;
            header.append(title);
            const id = document.createElement('small');
            id.textContent = `ID: ${machine.id}`;
            header.append(id);

            //機械の型式を表示
            const model = document.createElement('P');
            model.className = "mb-1";
            model.textContent = `型式： ${machine.model}`;
            machineDiv.append(model);
        })

    } catch (error) {
        // HTTPエラーが発生した場合はコンソールにエラーメッセージを表示
        console.error('機械情報の取得に失敗しました:', error);
        console.error(error.stack);
        document.getElementById('main-content').textContent = '機械情報の取得に失敗しました。';
    }

}
//親要素に対してクリックイベントを設定
sidbarList.addEventListener('click', function (event) {
    //操作された子要素を取得
    const link = event.target;

    //クリックされた要素が`machines-link`かを判定
    if (link.id == 'machines-link') {
        //機械情報を読み込む関数を呼び出す
        loadMachines();
    }
});