import * as FirebaseData from "./db/data.js";

import {
    Timestamp,
} from "https://www.gstatic.com/firebasejs/10.12.1/firebase-firestore.js";


let curDateMS = Timestamp.now().seconds * 1000;
let curDateSec = Timestamp.now().seconds;
console.log(curDateMS);
let DateToday = new Date(curDateMS);
console.log(DateToday);


// setInterval(function () {
//     curDateSec = Timestamp.now().seconds;
//     curDateMS = Timestamp.now().seconds * 1000;
//     console.log(curDateMS);

//     DateToday = new Date(curDateMS);
//     console.log(DateToday);
// }, 1000);

//Video Controller
let vidTimer = 0;
let playCt;
let video = document.getElementById('vidSrc');
let modalst = false;
let vidType;

let playCtm = () => {
    playCt = setInterval(async () => {
        if(vidTimer <= 30){
            vidTimer++;
            console.log(vidTimer);
            if (vidTimer >= 30 || vidTimer >= (video.duration - 1)) {
                // console.log(video.duration);
                vidTimer = 35;
                console.log("count up");
                clearInterval(playCt);
                let viddocid = document.getElementById("viddocid");
                console.log("update: ", viddocid.value, " ", vidType)
                let updateCount = await UpdateVwCount(viddocid.value, vidType);
            }
        }else{
            clearInterval(playCt);
        }
        
    }, 1000);
}

async function openModal(docid, type, mainid) {
    vidTimer = 0;
    clearInterval(playCt);
    let isDragging = JSON.parse(localStorage.getItem("isDragging"));
    console.log("drag Check: ", isDragging);
    if (isDragging) return;

    if (!modalst && (type == "vid" || type == "bt" || type == "OpNew")) {
        vidTimer = 0;
        clearInterval(playCt);
        vidType = type;
        console.log("modal: ", type);
        let vidModal = document.getElementById('vidModal')
        // let vidModal = new bootstrap.Modal(document.getElementById('vidModal'));
        // vidModal.show();

        if (vidModal?.classList.contains("show")) {
            //do nothing
        } else {
            // vidModal.classList.add("show");
            if(vidModal){
                let showvidModal = new bootstrap.Modal(document.getElementById('vidModal'));
                showvidModal.show();
            }
            
        }

        let vidcon1 = document.querySelector(".vidcon1");
        vidcon1.style.display = "none";
        let vidcon2 = document.querySelector('.vidcon2');
        vidcon2.style.display = "none";
        let tempconModal = document.querySelector('.tempconModal');
        tempconModal.style.display = "flex";
        modalst = true;

        let vidShare = document.getElementById('vidShare');

        let viddocidCon = document.getElementById("viddocidCon");
        if (type == "vid") {
            viddocidCon.style.display = "flex";
        } else {
            viddocidCon.style.display = "none";
        }

        if (type == "vid") {
            vidShare.style.display = "flex";
            let getdata = await DisplayVidHome(docid);
            
        }

        if (type == "bt") {
            vidShare.src = "";
            vidShare.style.display = "none";
            let getdata = await DisplayBTHome(docid);
        }

        if (type == "OpNew") {
            vidShare.src = "";
            vidShare.style.display = "none";
            let getdata = await DisplayNewVwHome(docid, mainid);
        }
        // let doc = document.querySelectorAll("div");
        // doc.forEach(element => {
        //     element.scrollTop = 0;
        // });
        localStorage.setItem("resetvidcon", true);
        console.log("resetvidcon set")
        tempconModal.style.display = "none";
        vidcon1.style.display = "inline-block";
        vidcon2.style.display = "inline-block";

        modalst = false;
    }
    if (!modalst && (type == "blt-vid" || type == "blt-ann" || type == "ev" || type == "new" || type == "upc")) {
        console.log("modal: ", type);
        // let annModal = new bootstrap.Modal(document.getElementById('annModal'));
        // annModal.hide();//trigger
        // annModal.show();
        let annModal = document.getElementById('annModal')
        // let vidModal = new bootstrap.Modal(document.getElementById('vidModal'));
        // vidModal.show();

        if (annModal.classList.contains("show")) {
            //do nothing
        } else {
            // vidModal.classList.add("show");
            let showannModal = new bootstrap.Modal(document.getElementById('annModal'));
            showannModal.show();
        }

        let annCon = document.querySelector(".annCon");
        annCon.style.display = "none";
        let tempconModal = document.querySelector('.tempconAnn');
        tempconModal.style.display = "flex";
        modalst = true;
        if (type == "blt-vid") {
            let getdata = await DisplayBLTmodal(docid);
        }

        if (type == "blt-ann") {
            let getdata = await DisplayAnnmodal(docid);
        }

        if (type == "ev") {
            let getdata = await DisplayEVmodal(docid);
        }

        if (type == "new") {
            let getdata = await DisplayNewVwmodal(docid);
        }

        if (type == "upc") {
            let getdata = await DisplayUPCmodal(docid);
        }

        setTimeout(() => {
            tempconModal.style.display = "none";
            annCon.style.display = "flex";
        }, 500);

        modalst = false;
    }
}

//Manage MyList
let manageListst = true;
async function manageMyList(id, docid) {
    if (manageListst) {
        manageListst = false;
        let mnglist = document.getElementById(id);
        let listType;
        console.log(listType);
        console.log("mng data: ", id, " ", docid);

        if (mnglist.classList.contains("bi-heart")) {
            listType = "add";
        } else {
            listType = "remove";
        }
        console.log("mng type: ", listType);
        if (listType == "remove") {
            mnglist.classList.add("bi-heart");
            mnglist.classList.remove("bi-heart-fill");

            mnglist.classList.add("text-white");
            mnglist.classList.remove("text-danger");
        } else {
            mnglist.classList.add("bi-heart-fill");
            mnglist.classList.remove("bi-heart");

            mnglist.classList.add("text-danger");
            mnglist.classList.remove("text-white");
        }

        await manageList(listType, docid);
        manageListst = true;
    }
}
export async function testGetFile() {
    let req = await FirebaseData.testGetFile()
    console.log("res: ", req);
    return req.fileURL;
}
window.addEventListener("load", () => {
    if (video) {
        // Add an event listener for the play event
        video.addEventListener('play', function () {
            playCtm();
            console.log('Video started playing');
        });

        // Add an event listener for the pause event
        video.addEventListener('pause', function () {
            clearInterval(playCt);
            console.log('Video paused');
        });
    }
    let vidModal = document.getElementById("vidModal");
    let annModal = document.getElementById("annModal");
    if (vidModal) {
        $("#vidModal").on('hide.bs.modal', function () {
            let vid = document.querySelectorAll("video");
            vidTimer = 0;
            clearInterval(playCt);
            vid.forEach(video => {
                video.pause();
                video.currentTime = 0;
            });
            console.log("Modal Close");
            $("#vidModal").hide();
            modalst = false;
        });
    }
    if (annModal) {
        $("#annModal").on('hide.bs.modal', function () {
            let vid = document.querySelectorAll("video");
            vidTimer = 0;
            clearInterval(playCt);
            vid.forEach(video => {
                video.pause();
                video.currentTime = 0;
            });
            console.log("Modal Close");
            modalst = false;
            $("#annModal").hide();
            modalst = false;
        });
    }
    let viddocid = document.getElementById("viddocid");
    if (viddocid) {
        viddocid.addEventListener("click", (e) => manageMyList(e.target.id, e.target.value))
    }
    // FirebaseData.testGetFile();
});


export async function DisplayEvent() {
    const getData = await FirebaseData.GetEvents();
    // const getData = 0;

    if (getData.length > 0) {
        console.log("EventData: ", getData);
        // getData.sort((a, b) => b.start.seconds - a.start.seconds);
        getData.forEach(data => {
            // let openhandle = "openModal('" + data.id + "','ev')";

            let node_1 = document.createElement('DIV');
            node_1.setAttribute('class', 'card');
            // node_1.setAttribute('onclick', openhandle);
            node_1.addEventListener("click", () => openModal(data.id, 'ev'));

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

            let date = new Date(data.start.seconds * 1000).toLocaleString(
                "en-us",
                {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                }
            );
            let time = new Date(data.start.seconds * 1000).toLocaleTimeString(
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

        let node_8 = document.createTextNode((new String("No Event Available.")));
        node_7.appendChild(node_8);

        let mainDiv = document.getElementById("listcon");

        mainDiv.appendChild(node_1);
    }
}

export async function DisplayBlt() {
    const getData = await FirebaseData.GetAnnounce();
    // const getData = 0;

    console.log("GetAnnounce: ", getData);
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

                // let openhandle = "openModal('" + element.docId + "','blt-vid')";
                // node_1.setAttribute('onclick', openhandle);
                node_1.addEventListener("click", () => openModal(element.docId, 'blt-vid'));
            } else if (element.type == "announcement") {
                let node_4 = document.createElement('I');
                node_4.setAttribute('class', 'bi bi-megaphone sideIconBlt');
                node_3.appendChild(node_4);

                // let openhandle = "openModal('" + element.id + "','blt-ann')";
                // node_1.setAttribute('onclick', openhandle);
                node_1.addEventListener("click", () => openModal(element.id, 'blt-ann'));
            } else if (element.type == "event") {
                let node_4 = document.createElement('I');
                node_4.setAttribute('class', 'bi bi-calendar-event sideIconBlt');
                node_3.appendChild(node_4);

                // let openhandle = "openModal('" + element.docId + "','ev')";
                // node_1.setAttribute('onclick', openhandle);
                node_1.addEventListener("click", () => openModal(element.docId, 'ev'));
            } else if (element.type == "new") {
                let node_4 = document.createElement('I');
                node_4.setAttribute('class', 'bi bi-camera-reels-fill sideIconBlt');
                node_3.appendChild(node_4);

                // let openhandle = "openModal('" + element.docId + "','new','" + element.id + "',)";
                // node_1.setAttribute('onclick', openhandle);
                node_1.addEventListener("click", () => openModal(element.docId, 'new', element.id));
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
        node_1.setAttribute('style', 'height: 150px;');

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

        let node_8 = document.createTextNode((new String("No Bulletin Available.")));
        node_7.appendChild(node_8);

        let mainDiv = document.getElementById("btlistcon");

        mainDiv.appendChild(node_1);
    }
}

export async function DisplayBT() {
    const getData = await FirebaseData.GetBTforHome();
    // const getData = 0;

    if (getData.length > 0) {
        console.log("EventData: ", getData);
        getData.sort((a, b) => b.date.seconds - a.date.seconds);
        getData.forEach(data => {
            // let openhandle = "openModal('" + data.id + "','bt')";
            let node_1 = document.createElement('DIV');
            node_1.setAttribute('class', 'card');
            // node_1.setAttribute('onclick', openhandle);
            node_1.addEventListener("click", () => openModal(data.id, 'bt'));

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

        let node_8 = document.createTextNode((new String("No Bits and Tips Available.")));
        node_7.appendChild(node_8);

        let mainDiv = document.getElementById("btcon");

        mainDiv.appendChild(node_1);
    }
}

export async function DisplayVw() {
    const getData = await FirebaseData.GetVideoforHome();
    // const getData = 0;

    if (getData.length > 0) {
        console.log("Videos: ", getData);
        getData.sort((a, b) => b.date.seconds - a.date.seconds);
        getData.forEach(data => {
            // let openhandle = "openModal('" + data.id + "','vid')";
            let node_1 = document.createElement('DIV');
            node_1.setAttribute('class', 'card');
            // node_1.setAttribute('onclick', openhandle);
            node_1.addEventListener("click", () => openModal(data.id, 'vid'));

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

        let node_8 = document.createTextNode((new String("No Views Available.")));
        node_7.appendChild(node_8);

        let mainDiv = document.getElementById("vwcon");

        mainDiv.appendChild(node_1);
    }
}

export async function DisplayUpc() {
    const getData = await FirebaseData.GetUpcoming();
    // const getData = 0;

    if (getData.length > 0) {
        let upcmaincon = document.getElementById("upcmaincon");
        upcmaincon.style.display = "block";
        console.log("Videos: ", getData);
        getData.sort((a, b) => b.date.seconds - a.date.seconds);
        getData.forEach(data => {
            // let openhandle = "openModal('" + data.id + "','upc')";
            let node_1 = document.createElement('DIV');
            node_1.setAttribute('class', 'card');
            // node_1.setAttribute('onclick', openhandle);
            node_1.addEventListener("click", () => openModal(data.id, 'upc'));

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

            let date = new Date(data.start.seconds * 1000).toLocaleString(
                "en-us",
                {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                }
            );
            let time = new Date(data.start.seconds * 1000).toLocaleTimeString(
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

            let datetime = date + " " + time;

            let node_7 = document.createTextNode((new String(datetime)));
            node_6.appendChild(node_7);

            let mainDiv = document.getElementById("upccon");

            mainDiv.appendChild(node_1);
        });
    } else {
        let upcmaincon = document.getElementById("upcmaincon");
        upcmaincon.style.display = "none";

    }
}

export async function DisplayFolders(gr) {
    const getData = await FirebaseData.GetFolders(gr);

    // console.log("GetFolders: ", getData)

    return getData;
}

export async function DisplayFiles(gr, sub) {
    const getData = await FirebaseData.GetFiles(gr, sub);

    return getData;
}
export async function GetURLData(dir, type) {
    try {
        const getData = await FirebaseData.getURL(dir, type);
        console.log("getBlob: ", getData)
        return getData;
    } catch (error) {
        console.log("error: ", error)
    }
}

export async function GetFile(docid) {
    const getData = await FirebaseData.GetFile(docid);
    console.log("getSingle: ", getData)
    return getData;
}

export async function GetSearch(val) {
    let getData = await FirebaseData.getFileBySearch(val);
    // console.log("get search data: ", getData);

    return getData;
}

export async function DisplayVidHome(docid) {
    const getData = await FirebaseData.getVidData(docid);
    let userList = await FirebaseData.getUserList();
    // let mainDiv = document.getElementById("vidcon");
    let vidsrc = document.getElementById("vidSrc");
    // vidsrc.src = "/getFile?url=test";
    console.log('data: ', getData);
    vidsrc.setAttribute("poster", getData.thumbnail);
    let vidtitle = document.getElementById("vidtitle");
    vidtitle.innerHTML = getData.title;
    let tags = document.getElementById("vidtag");
    tags.innerHTML = "";
    let getTags = [];


    getData.tags.forEach(element => {
        console.log("add tag")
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

    let vidShare = document.getElementById("vidShare");
    vidShare.src = window.location.origin + "/main/frame/sharehandler.html?img=" + getData?.thumbnail + "&title=" + getData?.title + "&id=" + docid;

    let viddocid = document.getElementById("viddocid");
    viddocid.value = docid;

    let viddate = document.getElementById("vidDate");
    viddate.innerHTML = datetime;

    let isExist = false;
    if (userList) {
        userList.forEach(data => {
            if (data.uid == docid) {
                isExist = true;
            }
        });
    }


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

    // const mediaSource = new MediaSource();
    // vidsrc.src = window.URL.createObjectURL(mediaSource);

    // // vidsrc.src = await fetch(getData.video, async (res) => {
    // //     console.log("vw res: ", res)
    // // })
    // mediaSource.addEventListener('sourceopen', async () => {
    //     const videoSourceBuffer = mediaSource.addSourceBuffer('video/mp4; codecs="avc1.64001e"');

    //     fetch(getData.video).then(function (response) {
    //         // The data has to be a JavaScript ArrayBuffer
    //         return response.arrayBuffer();
    //     }).then(function (videoData) {
    //         videoSourceBuffer.appendBuffer(videoData);
    //     });
    // });

    vidsrc.src = getData.video;
    // return getData.video

    // let mds = new MediaStream(getData.video)
    // vidsrc.srcObject = mds;

    // let mediaSource = new MediaSource(getData.video);
    // let mimeCodec = 'video/mp4; codecs="avc1.42E01E, mp4a.40.2"';
    // vidsrc.src = URL.createObjectURL(mediaSource);

    // if ("MediaSource" in window && MediaSource.isTypeSupported(mimeCodec)) {
    //     console.log(mediaSource.readyState); // closed
    //     mediaSource.addEventListener("sourceopen", sourceOpen);
    // } else {
    //     console.error("Unsupported MIME type or codec: ", mimeCodec);
    // }

    // async function sourceOpen() {
    //     console.log("is Open: ", this.readyState); // open
    //     const sourceBuffer = mediaSource.addSourceBuffer(mimeCodec);
    //     // const response = await fetch(getData.video);
    //     const response = await fetch(getData.video, {
    //         method: "GET",
    //         // ...
    //       });

    //     const stream = response.data;

    //     let streamNotDone = true;
    //     for await (const chunk of stream) {
    //         console.log('got', chunk);
    //         const { value, done } = await reader.read();
    //         if (done) { streamNotDone = false; break; }
    //         sourceBuffer.appendBuffer(value);
    //     }
    // }

    // function sourceOpen() {
    //     console.log("is Open: ", this.readyState); // open
    //     const sourceBuffer = mediaSource.addSourceBuffer(mimeCodec);
    //     fetchAB(getData.video, (buf) => {
    //         sourceBuffer.addEventListener("updateend", () => {
    //             // mediaSource.endOfStream();
    //             video.play();
    //             console.log(mediaSource.readyState); // ended
    //         });
    //         sourceBuffer.appendBuffer(buf);
    //     });
    // }

    // function fetchAB(url, cb) {
    //     console.log(url);
    //     const xhr = new XMLHttpRequest();
    //     xhr.open("get", url);
    //     xhr.responseType = "arraybuffer";
    //     xhr.onload = () => {
    //         cb(xhr.response);
    //     };
    //     xhr.send();
    // }

    // let mds = new MediaStream(getData.video)
    // vidsrc.srcObject = mds;
    // function fetchSegment() {
    //     return fetch(getData.video).then(res => res.arrayBuffer());
    // }
    // const mediaSource = new MediaSource();
    // vidsrc.src = URL.createObjectURL(mediaSource);

    // mediaSource.addEventListener('sourceopen', sourceOpen);
    // var sourceBuffer;
    // let mime = 'video/mp4; codecs="avc1.42E01E, mp4a.40.2"';
    

    // if ("MediaSource" in window && MediaSource.isTypeSupported(mimeCodec)) {
    //     console.log(mediaSource.readyState); // closed
    //     mediaSource.addEventListener("sourceopen", sourceOpen);
    // } else {
    //     console.error("Unsupported MIME type or codec: ", mimeCodec);
    // }

    // var intervalSegment = setInterval(async () => {
    //     if (sourceBuffer.updating) return;
    //     let data = await fetchSegment();
    //     if (queue.length > 0) {
    //         queue.push(data);
    //     } else {
    //         sourceBuffer.appendBuffer(data);
    //         vidsrc.play();
    //     }
    // }, 1000)
    // let queue = [];
    // async function sourceOpen() {
    //     let data = await fetchSegment();
    //     queue.push(data);
    //     sourceBuffer = mediaSource.addSourceBuffer(mime);
    //     sourceBuffer.mode = 'sequence';
    //     sourceBuffer.addEventListener('updateend', onUpdateEnd);
    //     vidsrc.play();
    //     sourceBuffer.appendBuffer(queue.shift());
    // }

    // function onUpdateEnd() {
    //     if (queue.length && !sourceBuffer.updating) {
    //         sourceBuffer.appendBuffer(queue.shift())
    //     } else {
    //         setTimeout(() => {
    //             onUpdateEnd();
    //         }, 500)
    //     }
    // }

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
        // let openhandle = "openModal('" + data.id + "','vid')";
        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'vidcard d-flex align-items-center');

        let node_2 = document.createElement('DIV');
        node_2.setAttribute('class', 'vidthcon d-inline-block pe-2 ');
        node_1.appendChild(node_2);

        let node_3 = document.createElement('DIV');
        node_3.setAttribute('class', ' h-100 w-100  d-flex align-items-center justify-content-center pointer');
        // node_3.setAttribute('onclick', openhandle);
        node_3.addEventListener("click", () => openModal(data.id, 'vid'));
        node_2.appendChild(node_3);

        let node_4 = document.createElement('IMG');
        node_4.setAttribute('class', 'vidth bg-black ');
        node_4.setAttribute('src', data.thumbnail);
        node_3.appendChild(node_4);

        let node_5 = document.createElement('DIV');
        node_5.setAttribute('class', 'vidct ps-2 d-inline-block');
        node_1.appendChild(node_5);

        let node_6 = document.createElement('H4');
        // node_6.setAttribute('onclick', openhandle);
        node_6.addEventListener("click", () => openModal(data.id, 'vid'));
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
            console.log("add tag")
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
        console.log("add tag")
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
        // let openhandle = "openModal('" + data.id + "','bt')";
        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'vidcard d-flex align-items-center');

        let node_2 = document.createElement('DIV');
        node_2.setAttribute('class', 'vidthcon d-inline-block pe-2 ');
        node_1.appendChild(node_2);

        let node_3 = document.createElement('DIV');
        node_3.setAttribute('class', ' h-100 w-100  d-flex align-items-center justify-content-center pointer');
        // node_3.setAttribute('onclick', openhandle);
        node_3.addEventListener("click", () => openModal(data.id, 'bt'));
        node_2.appendChild(node_3);

        let node_4 = document.createElement('IMG');
        node_4.setAttribute('class', 'vidth bg-black ');
        node_4.setAttribute('src', data.thumbnail);
        node_3.appendChild(node_4);

        let node_5 = document.createElement('DIV');
        node_5.setAttribute('class', 'vidct ps-2 d-inline-block');
        node_1.appendChild(node_5);

        let node_6 = document.createElement('H4');
        // node_6.setAttribute('onclick', openhandle);
        node_6.addEventListener("click", () => openModal(data.id, 'bt'));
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
            console.log("add tag")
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
        console.log("add tag")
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
    console.log("evDT: ", getData);

    let annHD = document.getElementById("annHD");
    annHD.innerHTML = "";

    let node_1 = document.createElement('IMG');
    if (getData.hasOwnProperty("thumbnail")) {
        node_1.setAttribute('src', getData.thumbnail);
        node_1.setAttribute('class', 'img-fluid');
        node_1.setAttribute('alt', '');
        annHD.appendChild(node_1);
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
    let annDT = document.getElementById("annDT");
    annDT.innerHTML = datetime;

    let annCT = document.getElementById("annCT");
    annCT.innerText = getData.description;
    console.log("annCT: ", getData.description);
}

export async function DisplayBLTmodal(docid) {
    let getData = await FirebaseData.getVidData(docid);
    console.log("vidDT: ", getData);
    let annHD = document.getElementById("annHD");
    annHD.innerHTML = "";
    annHD.style.position = "relative";
    let node_1a = document.createElement('IMG');
    if (getData.hasOwnProperty("thumbnail") && getData.hasOwnProperty("video")) {
        node_1a.setAttribute('src', getData.thumbnail);

        // let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();openModal('" + getData.id + "','vid')";
        // let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();";
        node_1a.addEventListener("click", () => {
            let annModal = document.getElementById('annModalClose');
            annModal.click();
            openModal(getData.id, 'vid');
        });
        // node_1a.setAttribute('onclick', openhandle);
        // node_1.setAttribute('controls', '');
        // node_1.setAttribute('autoplay', '');
        node_1a.setAttribute('class', 'w-100 pointer');
        node_1a.setAttribute('alt', '');
        annHD.appendChild(node_1a);

        let node_1c = document.createElement('DIV');
        node_1c.setAttribute('id', 'annPlaybtn');
        node_1c.setAttribute('class', 'bg-transparent ');
        node_1c.setAttribute('style', 'position: absolute; top: 50%; left: 50%; z-index: 3000;cursor: pointer;transform: translate(-50%, -50%);');
        // node_1c.setAttribute('onclick', openhandle);
        node_1c.addEventListener("click", () => {
            let annModal = document.getElementById('annModalClose');
            annModal.click();
            openModal(getData.id, 'vid');
        });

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
        console.log("vidDT: ", getData);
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

                // let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();openModal('" + getData.id + "','OpNew')";
                // let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();";
                node_1a.addEventListener("click", () => {
                    let annModal = document.getElementById('annModalClose');
                    annModal.click();
                    openModal(getData.id, 'OpNew');
                });
                // node_1a.setAttribute('onclick', openhandle);
                // node_1.setAttribute('controls', '');
                // node_1.setAttribute('autoplay', '');
                node_1a.setAttribute('class', 'w-100 pointer');
                node_1a.setAttribute('alt', '');
                annHD.appendChild(node_1a);

                let node_1c = document.createElement('DIV');
                node_1c.setAttribute('id', 'annPlaybtn');
                node_1c.setAttribute('class', 'bg-transparent ');
                node_1c.setAttribute('style', 'position: absolute; top: 50%; left: 50%; z-index: 3000;cursor: pointer;transform: translate(-50%, -50%);');
                // node_1c.setAttribute('onclick', openhandle);
                node_1c.addEventListener("click", () => {
                    let annModal = document.getElementById('annModalClose');
                    annModal.click();
                    openModal(getData.id, 'OpNew');
                });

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
        console.log("vidDT: ", getData);
        let annHD = document.getElementById("annHD");
        annHD.innerHTML = "";
        annHD.style.position = "relative";
        let node_1a = document.createElement('IMG');
        if (getData.hasOwnProperty("thumbnail") && getData.hasOwnProperty("video")) {
            node_1a.setAttribute('src', getData.thumbnail);

            // let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();openModal('" + getData.id + "','vid')";
            // node_1a.setAttribute('onclick', openhandle);
            // node_1.setAttribute('controls', '');
            // node_1.setAttribute('autoplay', '');
            node_1a.setAttribute('class', 'w-100 pointer');
            node_1a.setAttribute('alt', '');
            annHD.appendChild(node_1a);

            let node_2c = document.createElement('p');
            node_2c.innerHTML = "Premiere Ended";
            node_2c.setAttribute('class', 'text-white bg-dark w-100');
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

export async function DisplayUPCmodal(docid) {
    let getData = await FirebaseData.getNewVwData(docid);

    if (getData) {
        console.log("vidDT: ", getData);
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

                // let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();openModal('" + getData.id + "','OpNew')";
                // let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();";
                node_1a.addEventListener("click", () => {
                    let annModal = document.getElementById('annModalClose');
                    annModal.click();
                    openModal(getData.id, 'OpNew');
                });
                // node_1a.setAttribute('onclick', openhandle);
                // node_1.setAttribute('controls', '');
                // node_1.setAttribute('autoplay', '');
                node_1a.setAttribute('class', 'w-100 pointer');
                node_1a.setAttribute('alt', '');
                annHD.appendChild(node_1a);

                let node_1c = document.createElement('DIV');
                node_1c.setAttribute('id', 'annPlaybtn');
                node_1c.setAttribute('class', 'bg-transparent ');
                node_1c.setAttribute('style', 'position: absolute; top: 50%; left: 50%; z-index: 3000;cursor: pointer;transform: translate(-50%, -50%);');
                // node_1c.setAttribute('onclick', openhandle);
                node_1c.addEventListener("click", () => {
                    let annModal = document.getElementById('annModalClose');
                    annModal.click();
                    openModal(getData.id, 'OpNew');
                });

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
        getData = await FirebaseData.getAnnDataAlt(mainid);
        console.log("vidDT: ", getData);
        let annHD = document.getElementById("annHD");
        annHD.innerHTML = "";
        annHD.style.position = "relative";
        let node_1a = document.createElement('IMG');
        if (getData.hasOwnProperty("thumbnail") && getData.hasOwnProperty("video")) {
            node_1a.setAttribute('src', getData.thumbnail);

            // let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();openModal('" + getData.id + "','vid')";
            // node_1a.setAttribute('onclick', openhandle);
            // node_1.setAttribute('controls', '');
            // node_1.setAttribute('autoplay', '');
            node_1a.setAttribute('class', 'w-100 pointer');
            node_1a.setAttribute('alt', '');
            annHD.appendChild(node_1a);

            let node_2c = document.createElement('p');
            node_2c.innerHTML = "Premiere Ended";
            node_2c.setAttribute('class', 'text-white bg-dark w-100');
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
}

export async function DisplayAnnmodal(docid) {
    let getData = await FirebaseData.getAnnData(docid);
    console.log("vidDT: ", getData);
    let annHD = document.getElementById("annHD");
    annHD.innerHTML = "";
    annHD.style.position = "relative";
    let node_1a = document.createElement('IMG');
    if (getData.hasOwnProperty("thumbnail") && getData.hasOwnProperty("video")) {
        node_1a.setAttribute('src', getData.thumbnail);

        // let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();openModal('" + getData.id + "','vid')";
        // let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();";
        node_1a.addEventListener("click", () => {
            let annModal = document.getElementById('annModalClose');
            annModal.click();
            openModal(getData.id, 'vid');
        });
        // node_1a.setAttribute('onclick', openhandle);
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


    } else
        if (getData.hasOwnProperty("thumbnail")) {
            node_1a.setAttribute('src', getData.thumbnail);

            // let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();openModal('" + getData.id + "','vid')";
            let openhandle = "let annModal = document.getElementById('annModalClose');annModal.click();";
            node_1a.addEventListener("click", () => {
                let annModal = document.getElementById('annModalClose');
                annModal.click();
                openModal(getData.id, 'vid');
            });
            // node_1a.setAttribute('onclick', openhandle);
            // node_1.setAttribute('controls', '');
            // node_1.setAttribute('autoplay', '');
            node_1a.setAttribute('class', 'w-100 pointer');
            node_1a.setAttribute('alt', '');
            annHD.appendChild(node_1a);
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
    console.log("Random Tag: ", getData)
    let mainDiv = document.getElementById("tagList");
    mainDiv.innerHTML = "";
    tagf = getData;
    getData.forEach((tag) => {
        let node_1a = document.createElement("DIV");
        let node_Header_container = document.createElement("DIV");
        node_Header_container.className = "headerContainer";
        node_1a.setAttribute("id", tag.id + "-mcon");
    
        let node_1 = document.createElement("H4");
        node_1.setAttribute("class", "headText pt-3 px-3 ");
        node_Header_container.appendChild(node_1);
        node_1a.appendChild(node_Header_container);
    
        let node_2 = document.createTextNode(new String(tag.name));
        node_1.appendChild(node_2);
    
        let node_3 = document.createElement("DIV");
        node_3.setAttribute("id", tag.id + "-div");
        node_3.setAttribute("class", "d-flex justify-content-center");
        node_1a.appendChild(node_3);
    
        let node_4 = document.createElement("DIV");
        node_4.setAttribute("class", "scroll-container x-scroll");
        node_4.setAttribute("id", tag.id + "-con");
        node_3.appendChild(node_4);
    
        mainDiv.appendChild(node_1a);
      });
    console.log("tagf: ", tagf);
    tagf.forEach(async tagdata => {
        let getData2 = await FirebaseData.getVidbyTag([tagdata.name]);
        console.log("tag: ", tagdata.name);
        console.log("tag data: ", getData2);
        if (getData2.length > 0) {
            getData2.forEach(data => {
                let openhandle;
                console.log("is :", tagdata.name);

                let node_1 = document.createElement('DIV');
                node_1.setAttribute('class', 'card');
                // node_1.setAttribute('onclick', openhandle);
                if (tagdata.name == "Premiere") {
                    // openhandle = "openModal('" + data.id + "','OpNew')";
                    node_1.addEventListener("click", () => openModal(data.id, 'OpNew'));
                } else {
                    // openhandle = "openModal('" + data.id + "','vid')";
                    node_1.addEventListener("click", () => openModal(data.id, 'vid'));
                }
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
                    console.log("isDragging");

                });

                box.addEventListener('mouseleave', () => {
                    box.style.cursor = 'grab';
                    setTimeout(() => {
                        console.log("isNotDragging");
                        localStorage.setItem("isDragging", false);
                        isDown = false;
                    }, 200);

                });

                box.addEventListener('mouseup', () => {
                    box.style.cursor = 'grab';
                    setTimeout(() => {
                        console.log("isNotDragging");
                        localStorage.setItem("isDragging", false);
                        isDown = false;
                    }, 200);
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
                        // console.log("drag Check: ", isDragging);
                        if (!isDragging) {
                            setTimeout(() => {
                                localStorage.setItem("isDragging", true);
                                console.log("isDragging")
                            }, 50);

                        }
                    }


                });
            });
        } else {
            let findID = tagdata.id + "-mcon";
            let mainDiv = document.getElementById(findID);
            mainDiv.remove();
        }



    });

}

export async function GetTags() {
    let getData = await FirebaseData.getCat();

    return getData;
}
export async function SearchVid(sortBy, selFilter, sortType, srcIndex, vidsrcbar) {
    let getData = await FirebaseData.SearchVid(sortBy, selFilter, sortType, srcIndex, vidsrcbar);
    console.log("srcvid: ", getData);
    let mainDiv = document.getElementById("vidsrcList");
    if (srcIndex == 0) {
        vidsrcList.innerHTML = "";
    }

    if (getData) {
        getData.forEach(data => {
            // let openhandle = "openModal('" + data.id + "','vid')";

            let node_1 = document.createElement('DIV');
            node_1.setAttribute('class', 'vidcard d-flex pointer');
            // node_1.setAttribute('onclick', openhandle);
            node_1.addEventListener("click", () => openModal(data.id, 'vid'));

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
    console.log("user Data: ", getData)
}
export async function manageList(listType, docid) {
    let getdata = await FirebaseData.manageList(listType, docid);
}
export async function ManageListener() {
    window.onstorage = async () => {
        if (JSON.parse(localStorage.getItem("reloadpfp"))) {
            let getpfp = false;
            if (sessionStorage.getItem("pfp")) {
                getpfp = sessionStorage.getItem("pfp");
            }
            console.log("pfp: ", getpfp);
            let pfp1 = document.getElementById("profilePic1");
            let pfp2 = document.getElementById("profilePic2");
            if (pfp1 && getpfp) {
                pfp1.src = getpfp;
                pfp2.src = getpfp;
            }
            localStorage.setItem("reloadpfp", false);

        }
        if (JSON.parse(localStorage.getItem("reloadpf"))) {
            localStorage.setItem("reloadpf", false);
        }
    };

}

export async function getUserProfileData() {
    let getProfile = await FirebaseData.getUserData();
    if (sessionStorage.getItem("udt")) {
        let getData = JSON.parse(sessionStorage.getItem("udt"));
        console.log("userProfile: ", getData);
        if (getData) {
            let lrn = document.getElementById("lrn");
            let fn = document.getElementById("fn");
            let mn = document.getElementById("mn");
            let ln = document.getElementById("ln");
            let sn = document.getElementById("sn");
            let gr = document.getElementById("gr");
            let sec = document.getElementById("sec");
            let adr = document.getElementById("adr");
            let sex = document.getElementById("sex");
            let pfpmn = document.getElementById("pfpmn");
            let usrNm = document.getElementById("usrNm");
            let userLrn = document.getElementById("userLrn");


            if (lrn) {
                lrn.value = getData.LRN;
                fn.value = getData.first_Name;
                mn.value = getData.middle_Name;
                ln.value = getData.last_Name;
                sn.value = getData.suffix;
                gr.value = getData.grade;
                sec.value = getData.section;
                adr.value = getData.adviser;
                sex.value = getData.sex;

                if (getData.hasOwnProperty("photo_url")) {
                    pfpmn.src = getData.photo_url;
                }

                let fullName = "";
                if (getData.first_Name?.length > 0) {
                    fullName += getData.first_Name;
                }
                if (getData.middle_Name?.length > 0) {
                    fullName += " " + getData.middle_Name;
                }
                if (getData.last_Name?.length > 0) {
                    fullName += " " + getData.last_Name;
                }
                if (getData.suffix?.length > 0) {
                    fullName += " " + getData.suffix;
                }
                usrNm.innerText = fullName;
                userLrn.innerText = getData.LRN;
            }

        }
    }
}

export async function UpdateProfile(data) {
    let getData = await FirebaseData.UpdateProfile(data);

    if (localStorage.getItem("tst")) {
        let getToast = JSON.parse(localStorage.getItem("tst"));
        console.log("upd test", getToast);
        if (getToast.hasOwnProperty("type")) {
            manageToast("toast", getToast.type, getToast.tl, getToast.body);
            localStorage.removeItem("tst");
        }
    }


}

export async function UpdatePass(data) {
    let getData = await FirebaseData.UpdatePass(data);
    if (localStorage.getItem("tst")) {
        let getToast = JSON.parse(localStorage.getItem("tst"));
        console.log("upd pass", getToast);
        if (getToast.hasOwnProperty("type")) {
            manageToast("toast", getToast.type, getToast.tl, getToast.body);
            localStorage.removeItem("tst");
        }
    }
}

let UserList = [];
export async function getUserList() {
    let getData = false;
    if (UserList.length == 0) {
        getData = await FirebaseData.getUserList();
    }
    console.log("list: ", getData);
    if (getData) {
        let mainDiv = document.getElementById("vidsrcList");
        mainDiv.innerHTML = "";
        UserList = [];
        getData.forEach(async (docid) => {
            let getVidData = await FirebaseData.getVidData(docid.uid);

            if (getVidData) {
                if (!UserList.includes(getVidData)) {
                    UserList.push(getVidData);
                }
                console.log("list vid data: ", UserList);

                // let openhandle = "openModal('" + getVidData.id + "','vid')";

                let node_1 = document.createElement("DIV");
                node_1.setAttribute("class", "vidcard d-flex pointer pt-4");
                // node_1.setAttribute("onclick", openhandle);
                node_1.addEventListener("click", () => openModal(getVidData.id, 'vid'));

                let node_2 = document.createElement("DIV");
                node_2.setAttribute("class", "vidsrccon d-inline-block pe-2 ");
                node_1.appendChild(node_2);

                let node_3 = document.createElement("DIV");
                node_3.setAttribute(
                    "class",
                    " h-100 w-100  d-flex align-items-center justify-content-center"
                );
                node_2.appendChild(node_3);

                let node_4 = document.createElement("IMG");
                node_4.setAttribute("class", "vidsrc bg-black ");
                node_4.setAttribute("src", getVidData.thumbnail);
                node_3.appendChild(node_4);

                let node_5 = document.createElement("DIV");
                node_5.setAttribute(
                    "class",
                    "vidsrcct h-100  d-inline-block text-white text-start px-2 "
                );
                node_1.appendChild(node_5);

                let node_6 = document.createElement("H3");
                node_6.setAttribute("class", "vidsrctl pt-3");
                node_5.appendChild(node_6);

                let node_7 = document.createTextNode(new String(getVidData.title));
                node_6.appendChild(node_7);

                let node_8 = document.createElement("P");
                node_8.setAttribute("class", "vidsrcext py-1 ");
                node_5.appendChild(node_8);

                let date = new Date(getVidData.date.seconds * 1000).toLocaleString("en-us", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                });
                let time = new Date(getVidData.date.seconds * 1000).toLocaleTimeString(
                    "en-us",
                    {
                        hour: "2-digit",
                        minute: "2-digit",
                    }
                );

                let datetime = date + " " + time;
                let views;

                if (getVidData.hasOwnProperty("count")) {
                    views = "views: " + getVidData.count + " - " + datetime;
                } else {
                    views = "views: 0 - " + datetime;
                }

                node_8.innerText = views;

                let node_9 = document.createElement("DIV");
                node_9.setAttribute("id", "vidtag");
                node_9.setAttribute(
                    "class",
                    "tag-container x-scroll m-0 p-0 pt-1 text-white "
                );
                node_5.appendChild(node_9);

                getVidData.tags.forEach((element) => {
                    let node_10 = document.createElement("P");
                    node_10.innerText = element;
                    node_9.appendChild(node_10);
                });

                let isDown = false;
                let startX;
                let startY;
                let scrollLeft;
                let scrollTop;

                node_9.addEventListener("mousedown", (e) => {
                    isDown = true;
                    startX = e.pageX - node_9.offsetLeft;
                    startY = e.pageY - node_9.offsetTop;
                    scrollLeft = node_9.scrollLeft;
                    scrollTop = node_9.scrollTop;
                    node_9.style.cursor = "grabbing";
                });

                node_9.addEventListener("mouseleave", () => {
                    isDown = false;
                    node_9.style.cursor = "grab";
                });

                node_9.addEventListener("mouseup", () => {
                    isDown = false;
                    node_9.style.cursor = "grab";
                });

                document.addEventListener("mousemove", (e) => {
                    if (!isDown) return;
                    e.preventDefault();
                    const x = e.pageX - box.offsetLeft;
                    const y = e.pageY - box.offsetTop;
                    const walkX = (x - startX) * 1; // Change this number to adjust the scroll speed
                    const walkY = (y - startY) * 1; // Change this number to adjust the scroll speed
                    node_9.scrollLeft = scrollLeft - walkX;
                    node_9.scrollTop = scrollTop - walkY;
                });

                let node_11 = document.createElement("P");
                node_11.setAttribute("class", "vidsrcdesc");
                node_5.appendChild(node_11);

                let node_12 = document.createTextNode(new String(getVidData.description));
                node_11.appendChild(node_12);

                mainDiv.appendChild(node_1);
            }
        });
    } else if (UserList.length > 0) {
        let mainDiv = document.getElementById("vidsrcList");
        mainDiv.innerHTML = "";
        UserList.forEach(async (getVidData) => {

            if (getVidData) {
                console.log("list vid data: ", UserList);

                // let openhandle = "openModal('" + getVidData.id + "','vid')";

                let node_1 = document.createElement("DIV");
                node_1.setAttribute("class", "vidcard d-flex pointer pt-4");
                // node_1.setAttribute("onclick", openhandle);
                node_1.addEventListener("click", () => openModal(getVidData.id, 'vid'));

                let node_2 = document.createElement("DIV");
                node_2.setAttribute("class", "vidsrccon d-inline-block pe-2 ");
                node_1.appendChild(node_2);

                let node_3 = document.createElement("DIV");
                node_3.setAttribute(
                    "class",
                    " h-100 w-100  d-flex align-items-center justify-content-center"
                );
                node_2.appendChild(node_3);

                let node_4 = document.createElement("IMG");
                node_4.setAttribute("class", "vidsrc bg-black ");
                node_4.setAttribute("src", getVidData.thumbnail);
                node_3.appendChild(node_4);

                let node_5 = document.createElement("DIV");
                node_5.setAttribute(
                    "class",
                    "vidsrcct h-100  d-inline-block text-white text-start px-2 "
                );
                node_1.appendChild(node_5);

                let node_6 = document.createElement("H3");
                node_6.setAttribute("class", "vidsrctl pt-3");
                node_5.appendChild(node_6);

                let node_7 = document.createTextNode(new String(getVidData.title));
                node_6.appendChild(node_7);

                let node_8 = document.createElement("P");
                node_8.setAttribute("class", "vidsrcext py-1 ");
                node_5.appendChild(node_8);

                let date = new Date(getVidData.date.seconds * 1000).toLocaleString("en-us", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                });
                let time = new Date(getVidData.date.seconds * 1000).toLocaleTimeString(
                    "en-us",
                    {
                        hour: "2-digit",
                        minute: "2-digit",
                    }
                );

                let datetime = date + " " + time;
                let views;

                if (getVidData.hasOwnProperty("count")) {
                    views = "views: " + getVidData.count + " - " + datetime;
                } else {
                    views = "views: 0 - " + datetime;
                }

                node_8.innerText = views;

                let node_9 = document.createElement("DIV");
                node_9.setAttribute("id", "vidtag");
                node_9.setAttribute(
                    "class",
                    "tag-container x-scroll m-0 p-0 pt-1 text-white "
                );
                node_5.appendChild(node_9);

                getVidData.tags.forEach((element) => {
                    let node_10 = document.createElement("P");
                    node_10.innerText = element;
                    node_9.appendChild(node_10);
                });

                let isDown = false;
                let startX;
                let startY;
                let scrollLeft;
                let scrollTop;

                node_9.addEventListener("mousedown", (e) => {
                    isDown = true;
                    startX = e.pageX - node_9.offsetLeft;
                    startY = e.pageY - node_9.offsetTop;
                    scrollLeft = node_9.scrollLeft;
                    scrollTop = node_9.scrollTop;
                    node_9.style.cursor = "grabbing";
                });

                node_9.addEventListener("mouseleave", () => {
                    isDown = false;
                    node_9.style.cursor = "grab";
                });

                node_9.addEventListener("mouseup", () => {
                    isDown = false;
                    node_9.style.cursor = "grab";
                });

                document.addEventListener("mousemove", (e) => {
                    if (!isDown) return;
                    e.preventDefault();
                    const x = e.pageX - box.offsetLeft;
                    const y = e.pageY - box.offsetTop;
                    const walkX = (x - startX) * 1; // Change this number to adjust the scroll speed
                    const walkY = (y - startY) * 1; // Change this number to adjust the scroll speed
                    node_9.scrollLeft = scrollLeft - walkX;
                    node_9.scrollTop = scrollTop - walkY;
                });

                let node_11 = document.createElement("P");
                node_11.setAttribute("class", "vidsrcdesc");
                node_5.appendChild(node_11);

                let node_12 = document.createTextNode(new String(getVidData.description));
                node_11.appendChild(node_12);

                mainDiv.appendChild(node_1);
            }
        });
    } else {
        let mainDiv = document.getElementById("vidsrcList");
        mainDiv.innerHTML = "";

        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'd-flex justify-content-center align-items-center w-100');
        node_1.setAttribute('style', 'height: 80vh;');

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
        node_7.innerText = "No List Available.";
        node_2.appendChild(node_7);

        mainDiv.appendChild(node_1);
    }

}

export async function searchUserList(search) {
    let getData = UserList.filter((data) => {
        let findStr = data.search_string.search(search.toLowerCase());
        console.log("STR: ", data.search_string);
        console.log("findSTR: ", findStr);
        if (findStr >= 0) {
            return data;
        }
    }
    );
    console.log("search res list: ", getData);
    if (getData) {
        let mainDiv = document.getElementById("vidsrcList");
        mainDiv.innerHTML = "";
        getData.forEach(async (getVidData) => {

            if (getVidData) {
                console.log("list vid data: ", UserList);

                // let openhandle = "openModal('" + getVidData.id + "','vid')";

                let node_1 = document.createElement("DIV");
                node_1.setAttribute("class", "vidcard d-flex pointer pt-4");
                // node_1.setAttribute("onclick", openhandle);
                node_1.addEventListener("click", () => openModal(getVidData.id, 'vid'));

                let node_2 = document.createElement("DIV");
                node_2.setAttribute("class", "vidsrccon d-inline-block pe-2 ");
                node_1.appendChild(node_2);

                let node_3 = document.createElement("DIV");
                node_3.setAttribute(
                    "class",
                    " h-100 w-100  d-flex align-items-center justify-content-center"
                );
                node_2.appendChild(node_3);

                let node_4 = document.createElement("IMG");
                node_4.setAttribute("class", "vidsrc bg-black ");
                node_4.setAttribute("src", getVidData.thumbnail);
                node_3.appendChild(node_4);

                let node_5 = document.createElement("DIV");
                node_5.setAttribute(
                    "class",
                    "vidsrcct h-100  d-inline-block text-white text-start px-2 "
                );
                node_1.appendChild(node_5);

                let node_6 = document.createElement("H3");
                node_6.setAttribute("class", "vidsrctl pt-3");
                node_5.appendChild(node_6);

                let node_7 = document.createTextNode(new String(getVidData.title));
                node_6.appendChild(node_7);

                let node_8 = document.createElement("P");
                node_8.setAttribute("class", "vidsrcext py-1 ");
                node_5.appendChild(node_8);

                let date = new Date(getVidData.date.seconds * 1000).toLocaleString("en-us", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                });
                let time = new Date(getVidData.date.seconds * 1000).toLocaleTimeString(
                    "en-us",
                    {
                        hour: "2-digit",
                        minute: "2-digit",
                    }
                );

                let datetime = date + " " + time;
                let views;

                if (getVidData.hasOwnProperty("count")) {
                    views = "views: " + getVidData.count + " - " + datetime;
                } else {
                    views = "views: 0 - " + datetime;
                }

                node_8.innerText = views;

                let node_9 = document.createElement("DIV");
                node_9.setAttribute("id", "vidtag");
                node_9.setAttribute(
                    "class",
                    "tag-container x-scroll m-0 p-0 pt-1 text-white "
                );
                node_5.appendChild(node_9);

                getVidData.tags.forEach((element) => {
                    let node_10 = document.createElement("P");
                    node_10.innerText = element;
                    node_9.appendChild(node_10);
                });

                let isDown = false;
                let startX;
                let startY;
                let scrollLeft;
                let scrollTop;

                node_9.addEventListener("mousedown", (e) => {
                    isDown = true;
                    startX = e.pageX - node_9.offsetLeft;
                    startY = e.pageY - node_9.offsetTop;
                    scrollLeft = node_9.scrollLeft;
                    scrollTop = node_9.scrollTop;
                    node_9.style.cursor = "grabbing";
                });

                node_9.addEventListener("mouseleave", () => {
                    isDown = false;
                    node_9.style.cursor = "grab";
                });

                node_9.addEventListener("mouseup", () => {
                    isDown = false;
                    node_9.style.cursor = "grab";
                });

                document.addEventListener("mousemove", (e) => {
                    if (!isDown) return;
                    e.preventDefault();
                    const x = e.pageX - box.offsetLeft;
                    const y = e.pageY - box.offsetTop;
                    const walkX = (x - startX) * 1; // Change this number to adjust the scroll speed
                    const walkY = (y - startY) * 1; // Change this number to adjust the scroll speed
                    node_9.scrollLeft = scrollLeft - walkX;
                    node_9.scrollTop = scrollTop - walkY;
                });

                let node_11 = document.createElement("P");
                node_11.setAttribute("class", "vidsrcdesc");
                node_5.appendChild(node_11);

                let node_12 = document.createTextNode(new String(getVidData.description));
                node_11.appendChild(node_12);

                mainDiv.appendChild(node_1);
            }
        });
    } else {
        let mainDiv = document.getElementById("vidsrcList");
        mainDiv.innerHTML = "";

        let node_1 = document.createElement('DIV');
        node_1.setAttribute('class', 'd-flex justify-content-center align-items-center w-100');
        node_1.setAttribute('style', 'height: 80vh;');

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
        node_7.innerText = "No Video Found.";
        node_2.appendChild(node_7);

        mainDiv.appendChild(node_1);
    }

}

export async function login() {
    // await FirebaseData.login();
}

// export async function UpdatePass() {
//     const auth = getAuth();
//     let getpass = document.getElementById("updpass");
//     if (getpass.checkValidity() === false) {
//         getpass.reportValidity();
//     }
//     if (getpass.checkValidity()) {
//         const newPassword = getpass.value;
//         onAuthStateChanged(auth, (user) => {
//             if (user) {
//                 updatePassword(user, newPassword)
//                     .then(() => {
//                         // Update successful.
//                         successToast();
//                         getpass.value = "";
//                     })
//                     .catch((error) => {
//                         // An error ocurred
//                         // ...
//                         errToast(error);
//                     });
//             } else {
//                 console.log("invalid");
//             }
//         });
//     }
// }

//error chop[]
// const errorCode = error.code;
// const errorMessage = error.message;
// console.log(errorCode);
// console.log(errorMessage);
// let errorfeed = "";
// let arr = errorCode.split("/");
// let arr2 = arr[1].split("-");
// console.log(arr2);
// arr2.forEach((element) => {
//     errorfeed += " " + capitalizeFirstLetter(element);
// });
// errToast(errorfeed);

export async function checkuser() {
    await FirebaseData.checkuser();
}

export async function checkuserValidity() {
    await FirebaseData.checkuserValidity();
}

export async function logout() {
    await FirebaseData.logout();
}