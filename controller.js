import * as FirebaseData from "./db/data.js";

import {
    Timestamp,
} from "https://www.gstatic.com/firebasejs/10.1.0/firebase-firestore.js";


let curDateMS = Timestamp.now().seconds * 1000;
let curDateSec = Timestamp.now().seconds;
//console.log(curDateMS);
let DateToday = new Date(curDateMS);
//console.log(DateToday);


// setInterval(function () {
//     curDateSec = Timestamp.now().seconds;
//     curDateMS = Timestamp.now().seconds * 1000;
//     //console.log(curDateMS);

//     DateToday = new Date(curDateMS);
//     //console.log(DateToday);
// }, 1000);


export async function DisplayEvent() {
    const getData = await FirebaseData.GetEvents();
    // const getData = 0;

    if (getData.length > 0) {
        //console.log("EventData: ", getData);
        getData.sort((a, b) => b.date.seconds - a.date.seconds);
        getData.forEach(data => {
            let openhandle = "openModal('" + data.id + "','ev')";

            let node_1 = document.createElement('DIV');
            node_1.setAttribute('class', 'card');
            node_1.setAttribute('onclick', openhandle);

            let node_2 = document.createElement('IMG');
            node_2.setAttribute('src', data.thumbnail);
            node_2.setAttribute('class', 'card-img-top');
            node_2.setAttribute('alt', '...');
            node_1.appendChild(node_2);

            let node_3 = document.createElement('DIV');
            node_3.setAttribute('class', 'card-body flex-column ');
            node_1.appendChild(node_3);

            let node_4 = document.createElement('P');
            node_4.setAttribute('class', 'card-text1 pt-2 ');
            node_3.appendChild(node_4);

            let node_5 = document.createTextNode((new String(data.title)));
            node_4.appendChild(node_5);

            let node_6 = document.createElement('P');
            node_6.setAttribute('class', 'card-text2 pt-2 ');
            node_3.appendChild(node_6);

            let date = new Date(data.date.seconds * 1000).toLocaleString(
                "en-us",
                {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                }
            );
            let time = new Date(data.date.seconds * 1000).toLocaleTimeString(
                "en-us",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                }
            );

            let datetime = date + " " + time;

            let node_7 = document.createTextNode((new String(datetime)));
            node_6.appendChild(node_7);

            let mainDiv = document.getElementById("listcon");

            mainDiv.appendChild(node_1);
        });
    } else {
        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'd-flex justify-content-center align-items-center w-100');
        node_1.setAttribute('style', 'height: 264px;');

        let node_2 = document.createElement('DIV');
        node_2.setAttribute('class', 'd-flex flex-column justify-content-center align-items-center');
        node_1.appendChild(node_2);

        let node_3 = document.createElement('DIV');
        node_3.setAttribute('class', 'd-flex flex-row justify-content-center align-items-center');
        node_2.appendChild(node_3);

        let node_4 = document.createElement('I');
        node_4.setAttribute('class', 'bi bi-circle text-white ');
        node_4.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_4);

        let node_5 = document.createElement('I');
        node_5.setAttribute('class', 'bi bi-circle text-white ');
        node_5.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_5);

        let node_6 = document.createElement('I');
        node_6.setAttribute('class', 'bi bi-circle text-white ');
        node_6.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_6);

        let node_7 = document.createElement('P');
        node_7.setAttribute('class', 'text-white');
        node_7.setAttribute('style', 'font-size: 18px;');
        node_2.appendChild(node_7);

        let node_8 = document.createTextNode((new String("No event is available.")));
        node_7.appendChild(node_8);

        let mainDiv = document.getElementById("listcon");

        mainDiv.appendChild(node_1);
    }
}

export async function DisplayBlt() {
    const getData = await FirebaseData.GetAnnounce();
    // const getData = 0;

    //console.log("GetAnnounce: ", getData);
    if (getData.length > 0) {
        getData.sort((a, b) => b.date.seconds - a.date.seconds);
        getData.forEach(element => {

            let node_1 = document.createElement('DIV');
            node_1.setAttribute('class', 'blt-card d-flex flex-column ');

            let node_2 = document.createElement('DIV');
            node_2.setAttribute('class', 'blt-card-body d-flex flex-row');
            node_1.appendChild(node_2);

            let node_3 = document.createElement('DIV');
            node_3.setAttribute('class', 'w-25 d-flex justify-content-center align-content-center align-items-center ');
            node_2.appendChild(node_3);

            if (element.type == "video") {
                let node_4 = document.createElement('I');
                node_4.setAttribute('class', 'bi bi-play-btn sideIconBlt');
                node_3.appendChild(node_4);

                let openhandle = "openModal('" + element.docId + "','blt-vid')";
                node_1.setAttribute('onclick', openhandle);
            } else if (element.type == "announcement") {
                let node_4 = document.createElement('I');
                node_4.setAttribute('class', 'bi bi-megaphone sideIconBlt');
                node_3.appendChild(node_4);

                let openhandle = "openModal('" + element.id + "','blt-ann')";
                node_1.setAttribute('onclick', openhandle);
            } else if (element.type == "event") {
                let node_4 = document.createElement('I');
                node_4.setAttribute('class', 'bi bi-calendar-event sideIconBlt');
                node_3.appendChild(node_4);

                let openhandle = "openModal('" + element.docId + "','ev')";
                node_1.setAttribute('onclick', openhandle);
            } else if (element.type == "new") {
                let node_4 = document.createElement('I');
                node_4.setAttribute('class', 'bi bi-camera-reels-fill sideIconBlt');
                node_3.appendChild(node_4);

                let openhandle = "openModal('" + element.docId + "','new','" + element.id + "',)";
                node_1.setAttribute('onclick', openhandle);
            }

            let node_5 = document.createElement('DIV');
            node_5.setAttribute('class', 'w-75');
            node_2.appendChild(node_5);

            let node_6 = document.createElement('P');
            node_6.setAttribute('class', 'blt-card-text1 pt-2 ');
            node_5.appendChild(node_6);

            let node_7 = document.createTextNode((new String(element.title)));
            node_6.appendChild(node_7);

            let node_8 = document.createElement('P');
            node_8.setAttribute('class', 'blt-card-text2 pt-2 ');
            node_5.appendChild(node_8);

            let node_9 = document.createTextNode((new String(element.description)));
            node_8.appendChild(node_9);

            let node_10 = document.createElement('P');
            node_10.setAttribute('class', 'blt-card-text3 pt-2 ');
            node_5.appendChild(node_10);

            let date = new Date(element.date.seconds * 1000).toLocaleString(
                "en-us",
                {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                }
            );
            let time = new Date(element.date.seconds * 1000).toLocaleTimeString(
                "en-us",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                }
            );

            let datetime = date + " " + time;

            let node_11 = document.createTextNode((new String(datetime)));
            node_10.appendChild(node_11);

            let mainDiv = document.getElementById("btlistcon");

            mainDiv.appendChild(node_1);
        });
    } else {
        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'd-flex justify-content-center align-items-center w-100');
        node_1.setAttribute('style', 'height: 264px;');

        let node_2 = document.createElement('DIV');
        node_2.setAttribute('class', 'd-flex flex-column justify-content-center align-items-center');
        node_1.appendChild(node_2);

        let node_3 = document.createElement('DIV');
        node_3.setAttribute('class', 'd-flex flex-row justify-content-center align-items-center');
        node_2.appendChild(node_3);

        let node_4 = document.createElement('I');
        node_4.setAttribute('class', 'bi bi-circle text-white ');
        node_4.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_4);

        let node_5 = document.createElement('I');
        node_5.setAttribute('class', 'bi bi-circle text-white ');
        node_5.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_5);

        let node_6 = document.createElement('I');
        node_6.setAttribute('class', 'bi bi-circle text-white ');
        node_6.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_6);

        let node_7 = document.createElement('P');
        node_7.setAttribute('class', 'text-white');
        node_7.setAttribute('style', 'font-size: 18px;');
        node_2.appendChild(node_7);

        let node_8 = document.createTextNode((new String("No Bulletin is Available.")));
        node_7.appendChild(node_8);

        let mainDiv = document.getElementById("btlistcon");

        mainDiv.appendChild(node_1);
    }
}

export async function DisplayBT() {
    const getData = await FirebaseData.GetBTforHome();
    // const getData = 0;

    if (getData.length > 0) {
        //console.log("EventData: ", getData);
        getData.sort((a, b) => b.date.seconds - a.date.seconds);
        getData.forEach(data => {
            let openhandle = "openModal('" + data.id + "','bt')";
            let node_1 = document.createElement('DIV');
            node_1.setAttribute('class', 'card');
            node_1.setAttribute('onclick', openhandle);

            let node_2 = document.createElement('IMG');
            node_2.setAttribute('src', data.thumbnail);
            node_2.setAttribute('class', 'card-img-top');
            node_2.setAttribute('alt', '...');
            node_1.appendChild(node_2);

            let node_3 = document.createElement('DIV');
            node_3.setAttribute('class', 'card-body flex-column ');
            node_1.appendChild(node_3);

            let node_4 = document.createElement('P');
            node_4.setAttribute('class', 'card-text1 pt-2 ');
            node_3.appendChild(node_4);

            let node_5 = document.createTextNode((new String(data.title)));
            node_4.appendChild(node_5);

            let node_6 = document.createElement('P');
            node_6.setAttribute('class', 'card-text2 pt-2 ');
            node_3.appendChild(node_6);

            let date = new Date(data.date.seconds * 1000).toLocaleString(
                "en-us",
                {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                }
            );
            let time = new Date(data.date.seconds * 1000).toLocaleTimeString(
                "en-us",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                }
            );

            let views;
            if (data.hasOwnProperty("count")) {
                views = "Views: " + data.count;
            } else {
                views = "Views: 0";
            }

            let datetime = views + " - " + date + " " + time;

            let node_7 = document.createTextNode((new String(datetime)));
            node_6.appendChild(node_7);

            let mainDiv = document.getElementById("btcon");

            mainDiv.appendChild(node_1);
        });
    } else {
        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'd-flex justify-content-center align-items-center w-100');
        node_1.setAttribute('style', 'height: 264px;');

        let node_2 = document.createElement('DIV');
        node_2.setAttribute('class', 'd-flex flex-column justify-content-center align-items-center');
        node_1.appendChild(node_2);

        let node_3 = document.createElement('DIV');
        node_3.setAttribute('class', 'd-flex flex-row justify-content-center align-items-center');
        node_2.appendChild(node_3);

        let node_4 = document.createElement('I');
        node_4.setAttribute('class', 'bi bi-circle text-white ');
        node_4.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_4);

        let node_5 = document.createElement('I');
        node_5.setAttribute('class', 'bi bi-circle text-white ');
        node_5.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_5);

        let node_6 = document.createElement('I');
        node_6.setAttribute('class', 'bi bi-circle text-white ');
        node_6.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_6);

        let node_7 = document.createElement('P');
        node_7.setAttribute('class', 'text-white');
        node_7.setAttribute('style', 'font-size: 18px;');
        node_2.appendChild(node_7);

        let node_8 = document.createTextNode((new String("No Bits and Tips is Available.")));
        node_7.appendChild(node_8);

        let mainDiv = document.getElementById("btcon");

        mainDiv.appendChild(node_1);
    }
}

export async function DisplayVw() {
    const getData = await FirebaseData.GetVideoforHome();
    // const getData = 0;

    if (getData.length > 0) {
        //console.log("Videos: ", getData);
        getData.sort((a, b) => b.date.seconds - a.date.seconds);
        getData.forEach(data => {
            let openhandle = "openModal('" + data.id + "','vid')";
            let node_1 = document.createElement('DIV');
            node_1.setAttribute('class', 'card');
            node_1.setAttribute('onclick', openhandle);

            let node_2 = document.createElement('IMG');
            node_2.setAttribute('src', data.thumbnail);
            node_2.setAttribute('class', 'card-img-top');
            node_2.setAttribute('alt', '...');
            node_1.appendChild(node_2);

            let node_3 = document.createElement('DIV');
            node_3.setAttribute('class', 'card-body flex-column ');
            node_1.appendChild(node_3);

            let node_4 = document.createElement('P');
            node_4.setAttribute('class', 'card-text1 pt-2 ');
            node_3.appendChild(node_4);

            let node_5 = document.createTextNode((new String(data.title)));
            node_4.appendChild(node_5);

            let node_6 = document.createElement('P');
            node_6.setAttribute('class', 'card-text2 pt-2 ');
            node_3.appendChild(node_6);

            let date = new Date(data.date.seconds * 1000).toLocaleString(
                "en-us",
                {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                }
            );
            let time = new Date(data.date.seconds * 1000).toLocaleTimeString(
                "en-us",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                }
            );

            let views;
            if (data.hasOwnProperty("count")) {
                views = "Views: " + data.count;
            } else {
                views = "Views: 0";
            }

            let datetime = views + " - " + date + " " + time;

            let node_7 = document.createTextNode((new String(datetime)));
            node_6.appendChild(node_7);

            let mainDiv = document.getElementById("vwcon");

            mainDiv.appendChild(node_1);
        });
    } else {
        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'd-flex justify-content-center align-items-center w-100');
        node_1.setAttribute('style', 'height: 264px;');

        let node_2 = document.createElement('DIV');
        node_2.setAttribute('class', 'd-flex flex-column justify-content-center align-items-center');
        node_1.appendChild(node_2);

        let node_3 = document.createElement('DIV');
        node_3.setAttribute('class', 'd-flex flex-row justify-content-center align-items-center');
        node_2.appendChild(node_3);

        let node_4 = document.createElement('I');
        node_4.setAttribute('class', 'bi bi-circle text-white ');
        node_4.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_4);

        let node_5 = document.createElement('I');
        node_5.setAttribute('class', 'bi bi-circle text-white ');
        node_5.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_5);

        let node_6 = document.createElement('I');
        node_6.setAttribute('class', 'bi bi-circle text-white ');
        node_6.setAttribute('style', 'font-size: 40px;');
        node_3.appendChild(node_6);

        let node_7 = document.createElement('P');
        node_7.setAttribute('class', 'text-white');
        node_7.setAttribute('style', 'font-size: 18px;');
        node_2.appendChild(node_7);

        let node_8 = document.createTextNode((new String("No Views is Available.")));
        node_7.appendChild(node_8);

        let mainDiv = document.getElementById("vwcon");

        mainDiv.appendChild(node_1);
    }
}

export async function DisplayFolders(gr) {
    const getData = await FirebaseData.GetFolders(gr);

    //console.log("GetFolders: ", getData)

    getData.forEach(element => {
        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'foldercard pointer');
        node_1.setAttribute('id', element.folder_id);
        node_1.setAttribute('onclick', 'getFiles(this.id)');

        let node_2 = document.createElement('DIV');
        node_2.setAttribute('class', 'd-flex align-items-center folderbody');
        node_1.appendChild(node_2);

        let node_3 = document.createElement('I');
        node_3.setAttribute('class', 'bi bi-folder2 text-white');
        node_3.setAttribute('style', 'font-size: 40px;');
        node_2.appendChild(node_3);

        let node_4 = document.createElement('H4');
        node_4.setAttribute('class', 'foldername');
        node_2.appendChild(node_4);

        let node_5 = document.createTextNode((new String(element.name)));
        node_4.appendChild(node_5);

        let mainDiv = document.getElementById("folList");

        mainDiv.appendChild(node_1);
    });
}

export async function DisplayFiles(gr, sub) {
    const getData = await FirebaseData.GetFiles(gr, sub);

    //console.log("GetFiles: ", getData)
    let filetype = ["aac", "ai", "bmp", "cs", "css", "csv", "doc", "docx", "exe", "gif", "heic", "html", "java", "jpg", "js", "json", "jsx", "key", "m4p", "md", "mdx", "mov", "mp3", "mp4", "otf", "pdf", "php", "png", "ppt", "pptx", "psd", "py", "raw", "rb", "sass", "scss", "sh", "sql", "svg", "tiff", "tsx", "ttf", "txt", "wav", "woff", "xls", "xlsx", "xml", "yml"];
    let comtype = ["7z", "bz2", "cab", "gz", "gzip", "hqx", "img", "iso", "lha", "lzh", "mime", "rar", "tar", "taz", "tbz", "tgz", "tz", "uue", "vhd", "vmdk", "xz", "z", "zip", "zipx"];
    getData.forEach(async element => {
        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'foldercard pointer');
        node_1.setAttribute('id', element.id);
        node_1.setAttribute('onclick', 'openFile(this.id)');

        let node_2 = document.createElement('DIV');
        node_2.setAttribute('class', 'd-flex align-items-center folderbody');
        node_1.appendChild(node_2);

        let iconset;
        if (filetype.includes(element.ext.toLowerCase())) {
            //console.log("iconset found");
            iconset = "bi bi-filetype-" + element.ext.toString().toLowerCase() + " text-white";
        } else {
            if (comtype.includes(element.ext.toString().toLowerCase())) {
                iconset = "bi bi-file-zip text-white";
                //console.log("iconset found 2");
            } else {
                iconset = "bi bi-files text-white";
                //console.log("iconset not found");
            }
        }
        //console.log("iconset: ", iconset)

        let node_3 = document.createElement('I');
        node_3.setAttribute('class', iconset);
        node_3.setAttribute('style', 'font-size: 40px;');
        node_2.appendChild(node_3);

        let node_4 = document.createElement('H4');
        node_4.setAttribute('class', 'foldername');
        node_2.appendChild(node_4);

        let node_5 = document.createTextNode((new String(element.name)));
        node_4.appendChild(node_5);

        let mainDiv = document.getElementById("fileList");

        mainDiv.appendChild(node_1);
    });
}
export async function GetURLData(dir, type) {
    const getData = await FirebaseData.getURL(dir, type);
    //console.log("getBlob: ", getData)
    return getData;
}

export async function GetFile(docid) {
    const getData = await FirebaseData.GetFile(docid);
    //console.log("getSingle: ", getData)
    return getData;
}

export async function GetSearch(val) {
    let getData = await FirebaseData.getFileBySearch(val);
    //console.log("get search data: ", getData);

    let filetype = ["aac", "ai", "bmp", "cs", "css", "csv", "doc", "docx", "exe", "gif", "heic", "html", "java", "jpg", "js", "json", "jsx", "key", "m4p", "md", "mdx", "mov", "mp3", "mp4", "otf", "pdf", "php", "png", "ppt", "pptx", "psd", "py", "raw", "rb", "sass", "scss", "sh", "sql", "svg", "tiff", "tsx", "ttf", "txt", "wav", "woff", "xls", "xlsx", "xml", "yml"];
    let comtype = ["7z", "bz2", "cab", "gz", "gzip", "hqx", "img", "iso", "lha", "lzh", "mime", "rar", "tar", "taz", "tbz", "tgz", "tz", "uue", "vhd", "vmdk", "xz", "z", "zip", "zipx"];
    getData.forEach(async element => {
        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'foldercard pointer');
        node_1.setAttribute('id', element.id);
        node_1.setAttribute('onclick', 'openFile(this.id)');

        let node_2 = document.createElement('DIV');
        node_2.setAttribute('class', 'd-flex align-items-center folderbody');
        node_1.appendChild(node_2);

        let iconset;
        if (filetype.includes(element.ext.toLowerCase())) {
            //console.log("iconset found");
            iconset = "bi bi-filetype-" + element.ext.toString().toLowerCase() + " text-white";
        } else {
            if (comtype.includes(element.ext.toString().toLowerCase())) {
                iconset = "bi bi-file-zip text-white";
                //console.log("iconset found 2");
            } else {
                iconset = "bi bi-files text-white";
                //console.log("iconset not found");
            }
        }
        //console.log("iconset: ", iconset)

        let node_3 = document.createElement('I');
        node_3.setAttribute('class', iconset);
        node_3.setAttribute('style', 'font-size: 40px;');
        node_2.appendChild(node_3);

        let node_4 = document.createElement('H4');
        node_4.setAttribute('class', 'foldername');
        node_2.appendChild(node_4);

        let node_5 = document.createTextNode((new String(element.name)));
        node_4.appendChild(node_5);

        let mainDiv = document.getElementById("srcList");

        mainDiv.appendChild(node_1);
    });
}

export async function DisplayVidHome(docid) {
    const getData = await FirebaseData.getVidData(docid);
    let userList = await FirebaseData.getUserList();
    // let mainDiv = document.getElementById("vidcon");
    let vidsrc = document.getElementById("vidSrc");
    vidsrc.src = getData.video;
    vidsrc.setAttribute("poster", getData.thumbnail);
    let vidtitle = document.getElementById("vidtitle");
    vidtitle.innerHTML = getData.title;
    let tags = document.getElementById("vidtag");
    tags.innerHTML = "";
    let getTags = [];


    getData.tags.forEach(element => {
        //console.log("add tag")
        let ptag = "<p>" + element + "</p>";
        tags.innerHTML += ptag;
        getTags.push(element);
    });

    let viddesc = document.getElementById("vidInfo");
    viddesc.innerHTML = getData.description;

    let date = new Date(getData.date.seconds * 1000).toLocaleString(
        "en-us",
        {
            month: "short",
            day: "2-digit",
            year: "numeric",
        }
    );
    let time = new Date(getData.date.seconds * 1000).toLocaleTimeString(
        "en-us",
        {
            hour: "2-digit",
            minute: "2-digit",
        }
    );

    let datetime = date + " " + time;
    let views;

    if (getData.hasOwnProperty("count")) {
        views = "Views: " + getData.count;
    } else {
        views = "Views: 0";
    }

    let vidCount = document.getElementById("vidCount");
    vidCount.innerText = views;

    let viddocid = document.getElementById("viddocid");
    viddocid.value = docid;

    let viddate = document.getElementById("vidDate");
    viddate.innerHTML = datetime;

    let isExist = false;
    userList.forEach(data => {
        if (data.uid == docid) {
            isExist = true;
        }
    });

    if (isExist) {
        viddocid.classList.add("bi-heart-fill");
        viddocid.classList.remove("bi-heart");

        viddocid.classList.add("text-danger");
        viddocid.classList.remove("text-white");
    } else {
        viddocid.classList.add("bi-heart");
        viddocid.classList.remove("bi-heart-fill");

        viddocid.classList.add("text-white");
        viddocid.classList.remove("text-danger");
    }

    await GetRandomVid(getTags, docid);

    // let node_17a = document.createElement('P');
    // node_17.setAttribute('class', 'break');
    // let node_18 = document.createTextNode((datetime));
    // node_17a.appendChild(node_18);
    // node_16.appendChild(node_17a);

    // let node_19 = document.createElement('DIV');
    // node_19.setAttribute('id', 'vidrec');
    // node_19.setAttribute('class', 'pt-3 px-3 ');
    // node_5.appendChild(node_19);

    // let node_20 = document.createElement('DIV');
    // node_20.setAttribute('class', 'vidcard d-flex align-items-center pointer');
    // node_19.appendChild(node_20);

    // let node_21 = document.createElement('DIV');
    // node_21.setAttribute('class', 'vidthcon d-inline-block pe-2 ');
    // node_20.appendChild(node_21);

    // let node_22 = document.createElement('DIV');
    // node_22.setAttribute('class', ' h-100 w-100  d-flex align-items-center ');
    // node_21.appendChild(node_22);

    // let node_23 = document.createElement('IMG');
    // node_23.setAttribute('class', 'vidth bg-black ');
    // node_23.setAttribute('src', 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006.jpg');
    // node_22.appendChild(node_23);

    // let node_24 = document.createElement('DIV');
    // node_24.setAttribute('class', 'vidct d-inline-block');
    // node_20.appendChild(node_24);

    // let node_25 = document.createElement('H4');
    // node_25.setAttribute('class', 'vidtl pt-3');
    // node_24.appendChild(node_25);

    // let node_26 = document.createTextNode((new String("Title here")));
    // node_25.appendChild(node_26);

    // let node_27 = document.createElement('DIV');
    // node_27.setAttribute('id', 'vidtag');
    // node_27.setAttribute('class', 'tag-container x-scroll m-0 p-0 pt-2');
    // node_24.appendChild(node_27);

    // let node_28 = document.createElement('P');
    // let txtnode2 = document.createTextNode((new String("tag here")));
    // node_28.appendChild(txtnode2);
    // node_27.appendChild(node_28);

    // mainDiv.appendChild(node_1);
    // mainDiv.appendChild(node_5);

}
export async function GetRandomVid(tags, docid) {
    let getrandvid = await FirebaseData.GetRandomVid(tags, docid);
    let mainDiv = document.getElementById("vidrec");
    mainDiv.innerHTML = "";

    getrandvid.forEach(data => {
        let openhandle = "openModal('" + data.id + "','vid')";
        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'vidcard d-flex align-items-center');

        let node_2 = document.createElement('DIV');
        node_2.setAttribute('class', 'vidthcon d-inline-block pe-2 ');
        node_1.appendChild(node_2);

        let node_3 = document.createElement('DIV');
        node_3.setAttribute('class', ' h-100 w-100  d-flex align-items-center justify-content-center pointer');
        node_3.setAttribute('onclick', openhandle);
        node_2.appendChild(node_3);

        let node_4 = document.createElement('IMG');
        node_4.setAttribute('class', 'vidth bg-black ');
        node_4.setAttribute('src', data.thumbnail);
        node_3.appendChild(node_4);

        let node_5 = document.createElement('DIV');
        node_5.setAttribute('class', 'vidct ps-2 d-inline-block');
        node_1.appendChild(node_5);

        let node_6 = document.createElement('H4');
        node_6.setAttribute('onclick', openhandle);
        if (data.tags.length > 0) {
            node_6.setAttribute('class', 'vidtl pt-2 pointer');
            node_5.appendChild(node_6);
        } else {
            node_6.setAttribute('class', 'vidtl pointer');
            node_5.appendChild(node_6);
        }


        let node_7 = document.createTextNode((data.title));
        node_6.appendChild(node_7);

        let node_8 = document.createElement('DIV');
        node_8.setAttribute('id', 'vidtag');
        node_8.setAttribute('id', data.id);
        node_5.appendChild(node_8);

        // let node_9 = document.createElement('P');
        // node_8.appendChild(node_9);
        mainDiv.appendChild(node_1);
    });
    getrandvid.forEach(data => {
        let findvid = document.getElementById(data.id);
        findvid.setAttribute('class', 'tag-container x-scroll m-0 p-0 pt-2');
        data.tags.forEach(element => {
            //console.log("add tag")
            let ptag = "<p>" + element + "</p>";
            findvid.innerHTML += ptag;
        });
        const box = document.getElementById(data.id);

        let isDown = false;
        let startX;
        let startY;
        let scrollLeft;
        let scrollTop;

        box.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - box.offsetLeft;
            startY = e.pageY - box.offsetTop;
            scrollLeft = box.scrollLeft;
            scrollTop = box.scrollTop;
            box.style.cursor = 'grabbing';
        });

        box.addEventListener('mouseleave', () => {
            isDown = false;
            box.style.cursor = 'grab';
        });

        box.addEventListener('mouseup', () => {
            isDown = false;
            box.style.cursor = 'grab';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - box.offsetLeft;
            const y = e.pageY - box.offsetTop;
            const walkX = (x - startX) * 1; // Change this number to adjust the scroll speed
            const walkY = (y - startY) * 1; // Change this number to adjust the scroll speed
            box.scrollLeft = scrollLeft - walkX;
            box.scrollTop = scrollTop - walkY;
        });
    });
}

export async function DisplayBTHome(docid) {
    const getData = await FirebaseData.getBTData(docid);
    // let mainDiv = document.getElementById("vidcon");
    let vidsrc = document.getElementById("vidSrc");
    vidsrc.src = getData.video;
    vidsrc.setAttribute("poster", getData.thumbnail);
    let vidtitle = document.getElementById("vidtitle");
    vidtitle.innerHTML = getData.title;
    let tags = document.getElementById("vidtag");
    tags.innerHTML = "";
    let getTags = [];


    getData.tags.forEach(element => {
        //console.log("add tag")
        let ptag = "<p>" + element + "</p>";
        tags.innerHTML += ptag;
        getTags.push(element);
    });

    let viddesc = document.getElementById("vidInfo");
    viddesc.innerHTML = getData.description;

    let date = new Date(getData.date.seconds * 1000).toLocaleString(
        "en-us",
        {
            month: "short",
            day: "2-digit",
            year: "numeric",
        }
    );
    let time = new Date(getData.date.seconds * 1000).toLocaleTimeString(
        "en-us",
        {
            hour: "2-digit",
            minute: "2-digit",
        }
    );

    let datetime = date + " " + time; let views;

    if (getData.hasOwnProperty("count")) {
        views = "Views: " + getData.count;
    } else {
        views = "Views: 0";
    }

    let vidCount = document.getElementById("vidCount");
    vidCount.innerText = views;

    let viddocid = document.getElementById("viddocid");
    viddocid.value = docid;

    let viddate = document.getElementById("vidDate");
    viddate.innerHTML = datetime;


    await GetRandomBT(getTags, docid);

}
export async function GetRandomBT(tags, docid) {
    let getrandvid = await FirebaseData.GetRandomBT(tags, docid);
    let mainDiv = document.getElementById("vidrec");
    mainDiv.innerHTML = "";

    getrandvid.forEach(data => {
        let openhandle = "openModal('" + data.id + "','bt')";
        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'vidcard d-flex align-items-center');

        let node_2 = document.createElement('DIV');
        node_2.setAttribute('class', 'vidthcon d-inline-block pe-2 ');
        node_1.appendChild(node_2);

        let node_3 = document.createElement('DIV');
        node_3.setAttribute('class', ' h-100 w-100  d-flex align-items-center justify-content-center pointer');
        node_3.setAttribute('onclick', openhandle);
        node_2.appendChild(node_3);

        let node_4 = document.createElement('IMG');
        node_4.setAttribute('class', 'vidth bg-black ');
        node_4.setAttribute('src', data.thumbnail);
        node_3.appendChild(node_4);

        let node_5 = document.createElement('DIV');
        node_5.setAttribute('class', 'vidct ps-2 d-inline-block');
        node_1.appendChild(node_5);

        let node_6 = document.createElement('H4');
        node_6.setAttribute('onclick', openhandle);
        if (data.tags.length > 0) {
            node_6.setAttribute('class', 'vidtl pt-2 pointer');
            node_5.appendChild(node_6);
        } else {
            node_6.setAttribute('class', 'vidtl pointer');
            node_5.appendChild(node_6);
        }


        let node_7 = document.createTextNode((data.title));
        node_6.appendChild(node_7);

        let node_8 = document.createElement('DIV');
        node_8.setAttribute('id', 'vidtag');
        node_8.setAttribute('id', data.id);
        node_5.appendChild(node_8);

        // let node_9 = document.createElement('P');
        // node_8.appendChild(node_9);
        mainDiv.appendChild(node_1);
    });
    getrandvid.forEach(data => {
        let findvid = document.getElementById(data.id);
        findvid.setAttribute('class', 'tag-container x-scroll m-0 p-0 pt-2');
        data.tags.forEach(element => {
            //console.log("add tag")
            let ptag = "<p>" + element + "</p>";
            findvid.innerHTML += ptag;
        });
        const box = document.getElementById(data.id);

        let isDown = false;
        let startX;
        let startY;
        let scrollLeft;
        let scrollTop;

        box.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - box.offsetLeft;
            startY = e.pageY - box.offsetTop;
            scrollLeft = box.scrollLeft;
            scrollTop = box.scrollTop;
            box.style.cursor = 'grabbing';
        });

        box.addEventListener('mouseleave', () => {
            isDown = false;
            box.style.cursor = 'grab';
        });

        box.addEventListener('mouseup', () => {
            isDown = false;
            box.style.cursor = 'grab';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - box.offsetLeft;
            const y = e.pageY - box.offsetTop;
            const walkX = (x - startX) * 1; // Change this number to adjust the scroll speed
            const walkY = (y - startY) * 1; // Change this number to adjust the scroll speed
            box.scrollLeft = scrollLeft - walkX;
            box.scrollTop = scrollTop - walkY;
        });
    });
}

export async function DisplayNewVwHome(docid) {
    const getData = await FirebaseData.getNewVwData(docid);
    // let mainDiv = document.getElementById("vidcon");
    let vidsrc = document.getElementById("vidSrc");
    vidsrc.src = getData.video;
    vidsrc.setAttribute("poster", getData.thumbnail);
    let vidtitle = document.getElementById("vidtitle");
    vidtitle.innerHTML = getData.title;
    let tags = document.getElementById("vidtag");
    tags.innerHTML = "";
    let getTags = [];


    getData.tags.forEach(element => {
        //console.log("add tag")
        let ptag = "<p>" + element + "</p>";
        tags.innerHTML += ptag;
        getTags.push(element);
    });

    let viddesc = document.getElementById("vidInfo");
    viddesc.innerHTML = getData.description;

    let date = new Date(getData.date.seconds * 1000).toLocaleString(
        "en-us",
        {
            month: "short",
            day: "2-digit",
            year: "numeric",
        }
    );
    let time = new Date(getData.date.seconds * 1000).toLocaleTimeString(
        "en-us",
        {
            hour: "2-digit",
            minute: "2-digit",
        }
    );

    let datetime = date + " " + time;
    let views;

    if (getData.hasOwnProperty("count")) {
        views = "Views: " + getData.count;
    } else {
        views = "Views: 0";
    }

    let vidCount = document.getElementById("vidCount");
    vidCount.innerText = views;

    let viddocid = document.getElementById("viddocid");
    viddocid.value = docid;

    let viddate = document.getElementById("vidDate");
    viddate.innerHTML = datetime;

    let mainDiv = document.getElementById("vidrec");
    mainDiv.innerHTML = "";
    // await GetRandomBT(getTags, docid);

}

export async function DisplayEVmodal(docid) {
    let getData = await FirebaseData.getEventData(docid);
    //console.log("evDT: ", getData);

    let annHD = document.getElementById("annHD");
    annHD.innerHTML = "";

    let node_1 = document.createElement('IMG');
    if (getData.hasOwnProperty("thumbnail")) {
        node_1.setAttribute('src', getData.thumbnail);
    }
    node_1.setAttribute('class', 'img-fluid');
    node_1.setAttribute('alt', '');
    annHD.appendChild(node_1);

    let annTitle = document.getElementById("annTitle");
    annTitle.innerHTML = getData.title;

    let date = new Date(getData.start.seconds * 1000).toLocaleString(
        "en-us",
        {
            month: "short",
            day: "2-digit",
            year: "numeric",
        }
    );
    let time = new Date(getData.start.seconds * 1000).toLocaleTimeString(
        "en-us",
        {
            hour: "2-digit",
            minute: "2-digit",
        }
    );

    let datetime = date + " " + time;
    let annDT = document.getElementById("annDT");
    annDT.innerHTML = datetime;

    let annCT = document.getElementById("annCT");
    annCT.innerText = getData.description;
    //console.log("annCT: ", getData.description);
}

export async function DisplayBLTmodal(docid) {
    let getData = await FirebaseData.getVidData(docid);
    //console.log("vidDT: ", getData);
    let annHD = document.getElementById("annHD");
    annHD.innerHTML = "";
    annHD.style.position = "relative";
    let node_1a = document.createElement('IMG');
    if (getData.hasOwnProperty("thumbnail") && getData.hasOwnProperty("video")) {
        node_1a.setAttribute('src', getData.thumbnail);

        let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();openModal('" + getData.id + "','vid')";
        node_1a.setAttribute('onclick', openhandle);
        // node_1.setAttribute('controls', '');
        // node_1.setAttribute('autoplay', '');
        node_1a.setAttribute('class', 'w-100 pointer');
        node_1a.setAttribute('alt', '');
        annHD.appendChild(node_1a);

        let node_1c = document.createElement('DIV');
        node_1c.setAttribute('id', 'annPlaybtn');
        node_1c.setAttribute('class', 'bg-transparent ');
        node_1c.setAttribute('style', 'position: absolute; top: 50%; left: 50%; z-index: 3000;cursor: pointer;transform: translate(-50%, -50%);');
        node_1c.setAttribute('onclick', openhandle);

        let node_2c = document.createElement('I');
        node_2c.setAttribute('class', 'bi bi-play-circle-fill text-dark');
        node_2c.setAttribute('style', 'font-size: 60px;');
        node_1c.appendChild(node_2c);
        annHD.appendChild(node_1c);



    }


    let annTitle = document.getElementById("annTitle");
    annTitle.innerHTML = getData.title;

    let date = new Date(getData.date.seconds * 1000).toLocaleString(
        "en-us",
        {
            month: "short",
            day: "2-digit",
            year: "numeric",
        }
    );
    let time = new Date(getData.date.seconds * 1000).toLocaleTimeString(
        "en-us",
        {
            hour: "2-digit",
            minute: "2-digit",
        }
    );

    let datetime = date + " " + time;
    let annDT = document.querySelector("#annDT");
    annDT.innerHTML = datetime;

    let annCT = document.querySelector("#annCT");
    annCT.innerText = getData.description;

}
export async function DisplayNewVwmodal(docid, mainid) {
    let getData = await FirebaseData.getNewVwData(docid);

    if (getData) {
        //console.log("vidDT: ", getData);
        let annHD = document.getElementById("annHD");
        annHD.innerHTML = "";
        annHD.style.position = "relative";
        let node_1a = document.createElement('IMG');
        if (getData.hasOwnProperty("thumbnail") && getData.hasOwnProperty("video")) {
            node_1a.setAttribute('src', getData.thumbnail);
            curDateSec = Timestamp.now().seconds;
            // curDateSec >= getData.start.seconds && curDateSec <= getData.end.seconds
            if (curDateSec >= getData.start.seconds && curDateSec <= getData.end.seconds) {
                // node_1.setAttribute('controls', '');
                // node_1.setAttribute('autoplay', '');

                let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();openModal('" + getData.id + "','OpNew')";
                node_1a.setAttribute('onclick', openhandle);
                // node_1.setAttribute('controls', '');
                // node_1.setAttribute('autoplay', '');
                node_1a.setAttribute('class', 'w-100 pointer');
                node_1a.setAttribute('alt', '');
                annHD.appendChild(node_1a);

                let node_1c = document.createElement('DIV');
                node_1c.setAttribute('id', 'annPlaybtn');
                node_1c.setAttribute('class', 'bg-transparent ');
                node_1c.setAttribute('style', 'position: absolute; top: 50%; left: 50%; z-index: 3000;cursor: pointer;transform: translate(-50%, -50%);');
                node_1c.setAttribute('onclick', openhandle);

                let node_2c = document.createElement('I');
                node_2c.setAttribute('class', 'bi bi-play-circle-fill text-dark');
                node_2c.setAttribute('style', 'font-size: 60px;');
                node_1c.appendChild(node_2c);
                annHD.appendChild(node_1c);
            } else {
                node_1a.setAttribute('class', 'w-100');
                node_1a.setAttribute('alt', '');
                annHD.appendChild(node_1a);

                let node_1c = document.createElement('DIV');
                node_1c.setAttribute('id', 'annPlaybtn');
                node_1c.setAttribute('class', 'bg-transparent w-100');
                node_1c.setAttribute('style', 'position: absolute; top: 50%; left: 50%; z-index: 3000;transform: translate(-50%, -50%);text-align: center;');


                let node_2c = document.createElement('p');
                if (curDateSec > getData.end.seconds) {
                    node_2c.innerHTML = "Premiere Ended";
                } else {
                    node_2c.innerHTML = "Coming Soon";
                }
                node_2c.setAttribute('class', 'text-white bg-dark w-100');
                node_2c.setAttribute('style', 'font-size: 40px;');
                node_1c.appendChild(node_2c);
                annHD.appendChild(node_1c);
            }



        }


        let annTitle = document.getElementById("annTitle");
        annTitle.innerHTML = getData.title;

        let date = new Date(getData.start.seconds * 1000).toLocaleString(
            "en-us",
            {
                month: "short",
                day: "2-digit",
                year: "numeric",
            }
        );
        let time = new Date(getData.start.seconds * 1000).toLocaleTimeString(
            "en-us",
            {
                hour: "2-digit",
                minute: "2-digit",
            }
        );

        let datetime = date + " " + time;
        let annDT = document.querySelector("#annDT");
        annDT.innerHTML = datetime;

        let annCT = document.querySelector("#annCT");
        annCT.innerText = getData.description;
    } else {
        getData = await FirebaseData.getAnnData(mainid);
        //console.log("vidDT: ", getData);
        let annHD = document.getElementById("annHD");
        annHD.innerHTML = "";
        annHD.style.position = "relative";
        let node_1a = document.createElement('IMG');
        if (getData.hasOwnProperty("thumbnail") && getData.hasOwnProperty("video")) {
            node_1a.setAttribute('src', getData.thumbnail);

            let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();openModal('" + getData.id + "','vid')";
            node_1a.setAttribute('onclick', openhandle);
            // node_1.setAttribute('controls', '');
            // node_1.setAttribute('autoplay', '');
            node_1a.setAttribute('class', 'w-100 pointer');
            node_1a.setAttribute('alt', '');
            annHD.appendChild(node_1a);

            let node_2c = document.createElement('I');
            node_2c.setAttribute('class', 'bi bi-play-circle-fill text-dark');
            node_2c.setAttribute('style', 'font-size: 40px;');
            node_1c.appendChild(node_2c);
            annHD.appendChild(node_1c);


        }


        let annTitle = document.getElementById("annTitle");
        annTitle.innerHTML = getData.title;

        let date = new Date(getData.date.seconds * 1000).toLocaleString(
            "en-us",
            {
                month: "short",
                day: "2-digit",
                year: "numeric",
            }
        );
        let time = new Date(getData.date.seconds * 1000).toLocaleTimeString(
            "en-us",
            {
                hour: "2-digit",
                minute: "2-digit",
            }
        );

        let datetime = date + " " + time;
        let annDT = document.querySelector("#annDT");
        annDT.innerHTML = datetime;

        let annCT = document.querySelector("#annCT");
        annCT.innerText = getData.description;
    }

    // let annHD = document.getElementById("annHD");
    // annHD.innerHTML = "";

    // let node_1 = document.createElement('H4');
    // node_1.setAttribute('id', 'annTitle');

    // let node_2 = document.createTextNode((new String("Title Here")));
    // node_1.appendChild(node_2);

    // let node_3 = document.createElement('P');
    // node_3.setAttribute('id', 'annDT');

    // let node_4 = document.createTextNode((new String("Date Here")));
    // node_3.appendChild(node_4);

    // let node_5 = document.createElement('BR');

    // let node_6 = document.createElement('P');
    // node_6.setAttribute('id', 'annCT');

    // let node_7 = document.createTextNode((new String("Desc Here")));
    // node_6.appendChild(node_7);

}

export async function DisplayAnnmodal(docid) {
    let getData = await FirebaseData.getAnnData(docid);
    //console.log("vidDT: ", getData);
    let annHD = document.getElementById("annHD");
    annHD.innerHTML = "";
    annHD.style.position = "relative";
    let node_1a = document.createElement('IMG');
    if (getData.hasOwnProperty("thumbnail") && getData.hasOwnProperty("video")) {
        node_1a.setAttribute('src', getData.thumbnail);

        let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();openModal('" + getData.id + "','vid')";
        node_1a.setAttribute('onclick', openhandle);
        // node_1.setAttribute('controls', '');
        // node_1.setAttribute('autoplay', '');
        node_1a.setAttribute('class', 'w-100 pointer');
        node_1a.setAttribute('alt', '');
        annHD.appendChild(node_1a);

        let node_2c = document.createElement('I');
        node_2c.setAttribute('class', 'bi bi-play-circle-fill text-dark');
        node_2c.setAttribute('style', 'font-size: 40px;');
        node_1c.appendChild(node_2c);
        annHD.appendChild(node_1c);


    }


    let annTitle = document.getElementById("annTitle");
    annTitle.innerHTML = getData.title;

    let date = new Date(getData.date.seconds * 1000).toLocaleString(
        "en-us",
        {
            month: "short",
            day: "2-digit",
            year: "numeric",
        }
    );
    let time = new Date(getData.date.seconds * 1000).toLocaleTimeString(
        "en-us",
        {
            hour: "2-digit",
            minute: "2-digit",
        }
    );

    let datetime = date + " " + time;
    let annDT = document.querySelector("#annDT");
    annDT.innerHTML = datetime;

    let annCT = document.querySelector("#annCT");
    annCT.innerText = getData.description;

}
let tagf = [];
export async function GetRandomTag() {
    tagf = [];
    let getData = await FirebaseData.getCatRandom();
    //console.log("Random Tag: ", getData)
    let mainDiv = document.getElementById("tagList");
    mainDiv.innerHTML = "";
    tagf = getData;
    getData.forEach(tag => {
        let node_1a = document.createElement('DIV');
        node_1a.setAttribute('id', tag.id);

        let node_1 = document.createElement('H4');
        node_1.setAttribute('class', 'headText pt-3 px-3 ');
        node_1a.appendChild(node_1);

        let node_2 = document.createTextNode((new String(tag.name)));
        node_1.appendChild(node_2);

        let node_3 = document.createElement('DIV');
        node_3.setAttribute('id', tag.id + "-div");
        node_3.setAttribute('class', 'd-flex justify-content-center');
        node_1a.appendChild(node_3);

        let node_4 = document.createElement('DIV');
        node_4.setAttribute('class', 'scroll-container x-scroll');
        node_4.setAttribute('id', tag.id + "-con");
        node_3.appendChild(node_4);

        mainDiv.appendChild(node_1a);
    });
    //console.log("tagf: ", tagf);
    tagf.forEach(async tagdata => {
        let getData2 = await FirebaseData.getVidbyTag([tagdata.name]);
        //console.log("tag: ", tagdata.name);
        //console.log("tag data: ", getData2);
        if (getData2.length > 0) {
            getData2.forEach(data => {
                let openhandle;
                //console.log("is :", tagdata.name);
                if (tagdata.name == "Premiere") {

                    openhandle = "openModal('" + data.id + "','OpNew')";
                } else {
                    openhandle = "openModal('" + data.id + "','vid')";
                }
                let node_1 = document.createElement('DIV');
                node_1.setAttribute('class', 'card');
                node_1.setAttribute('onclick', openhandle);

                let node_2 = document.createElement('IMG');
                node_2.setAttribute('src', data.thumbnail);
                node_2.setAttribute('class', 'card-img-top');
                node_2.setAttribute('alt', '...');
                node_1.appendChild(node_2);

                let node_3 = document.createElement('DIV');
                node_3.setAttribute('class', 'card-body flex-column ');
                node_1.appendChild(node_3);

                let node_4 = document.createElement('P');
                node_4.setAttribute('class', 'card-text1 pt-2 ');
                node_3.appendChild(node_4);

                let node_5 = document.createTextNode((new String(data.title)));
                node_4.appendChild(node_5);

                let node_6 = document.createElement('P');
                node_6.setAttribute('class', 'card-text2 pt-2 ');
                node_3.appendChild(node_6);

                let date = new Date(data.date.seconds * 1000).toLocaleString(
                    "en-us",
                    {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                    }
                );
                let time = new Date(data.date.seconds * 1000).toLocaleTimeString(
                    "en-us",
                    {
                        hour: "2-digit",
                        minute: "2-digit",
                    }
                );

                let views;
                if (data.hasOwnProperty("count")) {
                    views = "Views: " + data.count;
                } else {
                    views = "Views: 0";
                }

                let datetime = views + " - " + date + " " + time;

                let node_7 = document.createTextNode((new String(datetime)));
                node_6.appendChild(node_7);

                let mainDiv = document.getElementById(tagdata.id + "-con");

                mainDiv.appendChild(node_1);

                const box = document.getElementById(tagdata.id + "-con");

                let isDown = false;
                let startX;
                let startY;
                let scrollLeft;
                let scrollTop;

                box.addEventListener('mousedown', (e) => {
                    isDown = true;
                    startX = e.pageX - box.offsetLeft;
                    startY = e.pageY - box.offsetTop;
                    scrollLeft = box.scrollLeft;
                    scrollTop = box.scrollTop;
                    box.style.cursor = 'grabbing';
                    //console.log("isDragging");

                });

                box.addEventListener('mouseleave', () => {
                    isDown = false;
                    box.style.cursor = 'grab';
                    setTimeout(() => {
                        //console.log("isNotDragging");
                        localStorage.setItem("isDragging", false);
                    }, 50);

                });

                box.addEventListener('mouseup', () => {
                    isDown = false;
                    box.style.cursor = 'grab';
                    setTimeout(() => {
                        //console.log("isNotDragging");
                        localStorage.setItem("isDragging", false);
                    }, 50);
                });

                document.addEventListener('mousemove', (e) => {
                    if (!isDown) return;
                    e.preventDefault();
                    const x = e.pageX - box.offsetLeft;
                    const y = e.pageY - box.offsetTop;
                    const walkX = (x - startX) * 1; // Change this number to adjust the scroll speed
                    const walkY = (y - startY) * 1; // Change this number to adjust the scroll speed
                    box.scrollLeft = scrollLeft - walkX;
                    box.scrollTop = scrollTop - walkY;
                    if (isDown) {
                        let isDragging = JSON.parse(localStorage.getItem("isDragging"));
                        // //console.log("drag Check: ", isDragging);
                        if (!isDragging) {
                            setTimeout(() => {
                                localStorage.setItem("isDragging", true);
                                //console.log("isDragging")
                            }, 100);

                        }
                    }


                });
            });
        } else {
            let mainDiv = document.getElementById(tagdata.id);
            mainDiv.remove();
        }



    });

}

export async function GetTags() {
    let getData = await FirebaseData.getCat();

    getData.forEach(data => {
        //console.log("tag: ", data.name)
        let node_1 = document.createElement('P');
        node_1.setAttribute('id', data.name);
        node_1.setAttribute('onclick', 'selFlr(this.id)');

        let node_2 = document.createTextNode((new String(data.name)));
        node_1.appendChild(node_2);

        let mainDiv = document.getElementById("tagListFlt");
        mainDiv.appendChild(node_1);
    });

}
export async function SearchVid(sortBy, selFilter, sortType, srcIndex, vidsrcbar) {
    let getData = await FirebaseData.SearchVid(sortBy, selFilter, sortType, srcIndex, vidsrcbar);
    //console.log("srcvid: ", getData);
    let mainDiv = document.getElementById("vidsrcList");

    if (getData) {
        getData.forEach(data => {
            let openhandle = "openModal('" + data.id + "','vid')";

            let node_1 = document.createElement('DIV');
            node_1.setAttribute('class', 'vidcard d-flex pointer pt-4');
            node_1.setAttribute('onclick', openhandle);

            let node_2 = document.createElement('DIV');
            node_2.setAttribute('class', 'vidsrccon d-inline-block pe-2 ');
            node_1.appendChild(node_2);

            let node_3 = document.createElement('DIV');
            node_3.setAttribute('class', ' h-100 w-100  d-flex align-items-center justify-content-center');
            node_2.appendChild(node_3);

            let node_4 = document.createElement('IMG');
            node_4.setAttribute('class', 'vidsrc bg-black ');
            node_4.setAttribute('src', data.thumbnail);
            node_3.appendChild(node_4);

            let node_5 = document.createElement('DIV');
            node_5.setAttribute('class', 'vidsrcct h-100  d-inline-block text-white text-start px-2 ');
            node_1.appendChild(node_5);

            let node_6 = document.createElement('H3');
            node_6.setAttribute('class', 'vidsrctl pt-3');
            node_5.appendChild(node_6);

            let node_7 = document.createTextNode((new String(data.title)));
            node_6.appendChild(node_7);

            let node_8 = document.createElement('P');
            node_8.setAttribute('class', 'vidsrcext py-1 ');
            node_5.appendChild(node_8);

            let date = new Date(data.date.seconds * 1000).toLocaleString(
                "en-us",
                {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                }
            );
            let time = new Date(data.date.seconds * 1000).toLocaleTimeString(
                "en-us",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                }
            );

            let datetime = date + " " + time;
            let views;

            if (data.hasOwnProperty("count")) {
                views = "views: " + data.count + " - " + datetime;
            } else {
                views = "views: 0 - " + datetime;
            }

            node_8.innerText = views;

            let node_9 = document.createElement('DIV');
            node_9.setAttribute('id', 'vidtag');
            node_9.setAttribute('class', 'tag-container x-scroll m-0 p-0 pt-1 text-white ');
            node_5.appendChild(node_9);

            data.tags.forEach(element => {
                let node_10 = document.createElement('P');
                node_10.innerText = element;
                node_9.appendChild(node_10);
            });

            let isDown = false;
            let startX;
            let startY;
            let scrollLeft;
            let scrollTop;

            node_9.addEventListener('mousedown', (e) => {
                isDown = true;
                startX = e.pageX - node_9.offsetLeft;
                startY = e.pageY - node_9.offsetTop;
                scrollLeft = node_9.scrollLeft;
                scrollTop = node_9.scrollTop;
                node_9.style.cursor = 'grabbing';
            });

            node_9.addEventListener('mouseleave', () => {
                isDown = false;
                node_9.style.cursor = 'grab';
            });

            node_9.addEventListener('mouseup', () => {
                isDown = false;
                node_9.style.cursor = 'grab';
            });

            document.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - box.offsetLeft;
                const y = e.pageY - box.offsetTop;
                const walkX = (x - startX) * 1; // Change this number to adjust the scroll speed
                const walkY = (y - startY) * 1; // Change this number to adjust the scroll speed
                node_9.scrollLeft = scrollLeft - walkX;
                node_9.scrollTop = scrollTop - walkY;
            });

            let node_11 = document.createElement('P');
            node_11.setAttribute('class', 'vidsrcdesc');
            node_5.appendChild(node_11);

            let node_12 = document.createTextNode((new String(data.description)));
            node_11.appendChild(node_12);

            mainDiv.appendChild(node_1);


        });
    }


    if (!getData || getData === undefined || getData.length < 10) {
        let vidSrcTemp = document.getElementById("vidSrcTemp");
        vidSrcTemp.style.display = "none";
        return false;
    } else {
        let vidSrcTemp = document.getElementById("vidSrcTemp");
        vidSrcTemp.style.display = "flex";
        return true;
    }
}
export async function UpdateVwCount(docid, vidType) {
    let getData = await FirebaseData.UpdateVwCount(docid, vidType)
    let vidCount = document.getElementById("vidCount");
    vidCount.innerText = "Views: " + getData;
}
export async function getUserData() {
    let getData = await FirebaseData.getUserData();
    //console.log("user Data: ", getData)
}
export async function manageList(listType, docid) {
    let getdata = await FirebaseData.manageList(listType, docid);
}
export async function getProfile() {
    window.addEventListener("storage", (event) => {
        let getpfp = localStorage.getItem("pfp");
        //console.log("pfp: ", getpfp);
        let pfp1 = document.getElementById("profilePic1");
        let pfp2 = document.getElementById("profilePic2");
        pfp1.src = getpfp;
        pfp2.src = getpfp;

    });
}

export async function login() {
    await FirebaseData.login();
}

export async function checkuser() {
    await FirebaseData.checkuser();
}