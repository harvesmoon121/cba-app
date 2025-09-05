import { db, auth, app, storage } from "./firestore.js";
import {
    where,
    query,
    addDoc,
    doc,
    updateDoc,
    limit,
    or,
    and,
    orderBy,
    collection,
    getDocs,
    getDoc,
    startAt,
    endAt,
    Timestamp,
    getCountFromServer,
    startAfter,
    endBefore,
    increment
} from 'https://www.gstatic.com/firebasejs/10.12.1/firebase-firestore.js'
import {
    ref,
    getDownloadURL,
    uploadBytes,
    deleteObject,
    getBlob,
    getStream,
    getBytes,
    updateMetadata
} from "https://www.gstatic.com/firebasejs/10.12.1/firebase-storage.js"
import { getAuth, getIdToken, signInWithEmailAndPassword, browserSessionPersistence, setPersistence, onAuthStateChanged, updatePassword, signOut, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/10.12.1/firebase-auth.js'

export const GetEvents = async () => {
    try {
        let curDateMS = (Timestamp.now().seconds * 1000);
        const start = new Date(curDateMS);
        // start.setHours(0, 0, 0, 0);
        let GetData = await getDocs(
            query(
                collection(db, "events"),
                where("start", ">=", start),
                orderBy("start", "asc")
            )
        );
        // //console.log("get evt len: ", GetData.docs.length);
        if (GetData.docs.length < 1) {
            GetData = await getDocs(
                query(
                    collection(db, "events"), 
                    orderBy("end", "desc"), 
                    limit(5)
                )
            );
        }
        // //console.log("DAtes ", new Date().getTime());
        // //console.log("Data: ", GetData.docs.map((res) => res.data()));

        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
};

export const GetHighlightEvent = async (type) => {
    try {
        const GetData = await getDocs(
            query(
                collection(db, "announcement"),
                // collection(db, "announcement"),
                where("type", "==", type),
                orderBy("date", "desc")
                // orderBy("date", "desc")
            )
        );

        // //console.log("DAtes ", new Date().getTime());
        // //console.log(
        //   "Data: ",
        //   GetData.docs.map((res) => res.data())
        // );

        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
};

export const GetVideo = async (Tags) => {
    try {
        const GetData = await getDocs(
            query(
                collection(db, "views"),
                where("tags", "array-contains-any", Tags)
            )
        );

        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
};

export const GetAnnounce = async () => {
    try {
        // let udt = (new Date().getTime()) - (604800000 * 1);
        // const start = new Date(udt);
        // const end = new Date();
        // start.setHours(0, 0, 0, 0);
        // end.setHours(23, 59, 59, 999);

        // const GetData = await getDocs(
        //     query(
        //         collection(db, "announcement"),
        //         where("date", ">=", start),
        //         where("date", "<=", end),
        //         limit(5)
        //     )
        // );

        let DateMS = (Timestamp.now().seconds * 1000);
        let StartMS = (Timestamp.now().seconds * 1000) - (604800000 * 1);
        const end = new Date(DateMS);
        const start = new Date(StartMS);

        let GetData = await getDocs(
            query(
                collection(db, "announcement"),
                where("date", "<=", end),
                where("date", ">=", start),
                where("type", "!=", "highlight"),
                orderBy("date", "desc"),
                limit(5)
            )
        );
        // //console.log("get ann len: ", GetData.docs.length);
        if (GetData.docs.length < 1) {
            GetData = await getDocs(
                query(
                    collection(db, "announcement"), 
                    orderBy("date", "desc"), 
                    limit(5)
                )
            );
        }
        // //console.log( GetData.docs.map((res) => res.data()))
        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
};

export const GetUpcoming = async () => {
    try {
        // let udt = (new Date().getTime()) - (604800000 * 1);
        // const start = new Date(udt);
        // const end = new Date();
        // start.setHours(0, 0, 0, 0);
        // end.setHours(23, 59, 59, 999);

        // const GetData = await getDocs(
        //     query(
        //         collection(db, "announcement"),
        //         where("date", ">=", start),
        //         where("date", "<=", end),
        //         limit(5)
        //     )
        // );

        let DateMS = (Timestamp.now().seconds * 1000);
        // let StartMS = (Timestamp.now().seconds * 1000) - (604800000 * 1);
        const start = new Date(DateMS);

        // //console.log("FInding PRE")
        const GetData = await getDocs(
            query(
                collection(db, "new"),
                where("start", ">", start)
            )
        );
        // //console.log( GetData.docs.map((res) => res.data()))
        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
};




export const GetAnnounceBlt = async () => {
    try {
        // let udt = (new Date().getTime()) - (604800000 * 1);
        // const start = new Date(udt);
        // const end = new Date();
        // start.setHours(0, 0, 0, 0);
        // end.setHours(23, 59, 59, 999);

        // const GetData = await getDocs(
        //     query(
        //         collection(db, "announcement"),
        //         where("date", ">=", start),
        //         where("date", "<=", end),
        //         limit(5)
        //     )
        // );
        let DateMS = (Timestamp.now().seconds * 1000) - (604800000 * 1);
        const start = new Date(DateMS);

        let GetData = await getDocs(
            query(
                collection(db, "announcement"),
                where("date", ">=", start),
                orderBy("date", "desc")
            )
        );
        // //console.log("get ann len: ", GetData.docs.length);
        if (GetData.docs.length < 1) {
            GetData = await getDocs(
                query(
                    collection(db, "announcement"), 
                    orderBy("date", "desc"), 
                    limit(5)
                )
            );
        }
        // //console.log( GetData.docs.map((res) => res.data()))
        let arr = [];
        GetData.docs.map((res) => {
            if (res.data().type != "highlight") {
                arr.push(res.data());
            }
        });
        return arr;
    } catch (error) {
        //console.log("Errors", error);
    }
};

export const GetBits = async () => {
    try {
        let curDateSec = Timestamp.now().seconds;
        let tm = curDateSec * 1000;
        const start = new Date(tm);
        const end = new Date(tm);
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);

        const GetData = await getDocs(
            query(
                collection(db, "bits-and-tips"),
                where("schedule", ">=", start),
                where("schedule", "<=", end),
                limit(10)
            )
        );
        // //console.log("get bt len: ", GetData.docs.length);
        if (GetData.docs.length < 1) {
            GetData = await getDocs(
                query(
                    collection(db, "bits-and-tips"), 
                    orderBy("schedule", "desc"), 
                    limit(5)
                )
            );
        }


        // //console.log(
        //     "Bits ",
        //     GetData.docs.map((res) => res.data())
        // );
        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
};

export const GetVideoforHome = async () => {
    try {
        // let udt = (new Date().getTime()) - (604800000 * 1);
        // const start = new Date(udt);
        // const end = new Date();
        // start.setHours(0, 0, 0, 0);
        // end.setHours(23, 59, 59, 999);
        let curDateMS = Timestamp.now().seconds * 1000;
        const start = new Date(curDateMS);

        const GetData = await getDocs(
            query(
                collection(db, "views"),
                where("date", "<=", start),
                orderBy("date", "desc"),
                limit(10)
            )
        );

        // //console.log(
        //     "Bits ",
        //     GetData.docs.map((res) => res.data())
        // );
        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
};

export const GetBTforHome = async () => {
    try {
        // let curDateMS = Timestamp.now().seconds * 1000;
        // const start = new Date(curDateMS);

        // const GetData = await getDocs(
        //     query(
        //         collection(db, "bits-and-tips"),
        //         where("date", "<=", start),
        //         orderBy("date", "desc"),
        //         limit(10)
        //     )
        // );
        let curDateSec = Timestamp.now().seconds;
        // let udt = (new Date().getTime()) - (604800000 * 1);
        let tm = curDateSec * 1000;
        const start = new Date(tm);
        const end = new Date(tm);
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);

        let GetData = await getDocs(
            query(
                collection(db, "bits-and-tips"),
                where("schedule", ">=", start),
                where("schedule", "<=", end)
            )
        );
        // //console.log("get ann len: ", GetData.docs.length);
        if (GetData.docs.length < 1) {
            GetData = await getDocs(
                query(
                    collection(db, "bits-and-tips"), 
                    orderBy("schedule", "desc"), 
                    limit(5)
                )
            );
        }
        // //console.log(
        //     "Bits ",
        //     GetData.docs.map((res) => res.data())
        // );
        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
};

export const GetCategories = async () => {
    try {
        const GetData = await getDocs(collection(db, "categories"));

        // //console.log(
        //     "Catg: ",
        //     GetData.docs.map((res) => res.data())
        // );
        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
};

export const AnnScreenGetData = async () => {
    try {
        const GetData = await getDocs(query(collection(db, "announcement"), orderBy("date", "desc"), limit(30)));

        // //console.log(
        //     "AnnScreenGetData ",
        //     GetData.docs.map((res) => res.data())
        // );
        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
};

export const GetFolders = async (gr) => {
    try {
        //console.log("Find: ", gr)
        const GetData = await getDocs(
            query(collection(db, "folders"), where("dir_id", "==", gr))
        );

        // //console.log(
        //     "GetFolders ",
        //     GetData.docs.map((res) => res.data())
        // );
        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
};
export const GetFiles = async (gr, subj) => {
    try {
        // //console.log("Find files: ", subj)
        const GetData = await getDocs(
            query(
                query(collection(db, "documents"), where("dir_id", "==", subj),)
            )
        );
        const GetData2 = await getDocs(
            query(collection(db, "folders"), where("dir_id", "==", subj))
        );
        // //console.log(
        //     "GetFiles ",
        //     GetData.docs.map((res) => { let data = { data: res.data(), id: res.id }; return data })
        // );
        let dataf = [];
        GetData2.docs.map(res => {
            let datah = res.data();
            datah.id = res.id;
            datah.file = "";
            dataf.push(datah);
        });
        GetData.docs.map(res => {
            let datah = res.data();
            datah.id = res.id;
            datah.file = "";
            dataf.push(datah);
        });
        // return GetData.docs.map((res) => res.data());
        return dataf;

    } catch (error) {
        //console.log("Errors", error);
    }
};
export const GetFile = async (docid) => {
    try {
        const docRef = doc(db, "documents", docid);
        const GetData = await getDoc(docRef);
        let data = GetData.data();
        data.file = "";
        // //console.log(
        //     "Get single File ",
        //     GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        // );
        // return GetData.docs.map((res) => res.data());
        // return GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        return data;
    } catch (error) {
        //console.log("Errors", error);
    }
};

const GetFilesBase = async ({ dirId }) => {
    try {
        const folders = await getDocs(
            query(collection(db, "folders"), where("dir_id", "==", dirId))
        );
        const documents = await getDocs(
            query(collection(db, "documents"), where("dir_id", "==", dirId))
        );
        const files = [];
        for (const f of folders.docs) {
            files.push({ ...f.data(), id: f.id });
        }
        for (const d of documents.docs) {
            files.push({ ...d.data(), id: d.id });
        }

        let NewData = files.map((res) => {
            let EditData = {
                CreatedLabel: {
                    CreatedDate: new Date(res.date.seconds * 1000).toLocaleString(
                        "en-us",
                        {
                            month: "short",
                            day: "2-digit",
                            year: "numeric",
                        }
                    ),
                    CreatedTime: new Date(res.date.seconds * 1000).toLocaleTimeString(
                        "en-us",
                        {
                            hour: "2-digit",
                            minute: "2-digit",
                        }
                    ),
                },
                ...res,
            };
            return EditData;
        });
        return NewData;
    } catch (error) {
        //console.log("Errors", error);
    }
};

export const getEventData = async (docid) => {
    try {
        const docRef = doc(db, "events", docid);
        const GetData = await getDoc(docRef);
        let data = GetData.data();
        // //console.log(
        //     "Get single File ",
        //     GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        // );
        // return GetData.docs.map((res) => res.data());
        // return GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        return data;
    } catch (error) {
        //console.log("Errors", error);
    }
}
const fetchVid = async (fetchURL, idToken, URLdecode) => {
    const response = await fetch(fetchURL, {
        method: "POST", // *GET, POST, PUT, DELETE, etc.
        mode: "same-origin", // no-cors, *cors, same-origin
        cache: "no-cache", // *default, no-cache, reload, force-cache, only-if-cached
        credentials: "same-origin", // include, *same-origin, omit
        headers: {
            "Content-Type": "application/json",
            // 'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: JSON.stringify({ accessToken: idToken, request: URLdecode }), // body data type must match "Content-Type" header
    })
    // return response.json();
}
export const fetchToken = async () => {
    const idToken = await auth.currentUser.getIdToken(/* forceRefresh */ true).then(function (idToken) {
        // Send token to your backend via HTTPS
        // ...
        return idToken;
    }).catch(function (error) {
        // Handle error
    });
    // let fetchUser = "http://127.0.0.1:5001/dyci-learned/us-central1/app/check";
    let fetchUser = "https://us-central1-dyci-learned.cloudfunctions.net/app/check";
    // let fetchUser = window.location.origin + "/check";
    const response = await fetch(fetchUser, {
        method: "POST", // *GET, POST, PUT, DELETE, etc.
        // mode: "same-origin", // no-cors, *cors, same-origin
        // cache: "no-cache", // *default, no-cache, reload, force-cache, only-if-cached
        // credentials: "same-origin", // include, *same-origin, omit
        // redirect: 'follow',
        headers: {
            "Content-Type": "application/json",
            // 'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: JSON.stringify({ accessToken: idToken }), // body data type must match "Content-Type" header
    })
    return response.json();
}
export const getVidData = async (docid) => {
    try {
        //console.log("search doc: ", docid);
        const docRef = doc(db, "views", docid);

        const GetData = await getDoc(docRef);

        // await fetchToken(idToken,fetchUser);
        // //console.log("idToken: ", idToken);

        let data = GetData.data();
        let urlSlice1 = data.video.split("dyci-learned.appspot.com/o/")
        let urlSlice2 = urlSlice1[1].split("?alt");
        //console.log("slice URL: ", urlSlice2[0]);
        let URLdecode = decodeURIComponent(urlSlice2[0]);
        //console.log("decode URL: ", URLdecode);
        //console.log("ret data:", data);

        let userToken = await fetchToken();
        // http://127.0.0.1:5001/dyci-learned/us-central1/app/
        // let fetchLoc = "http://127.0.0.1:5001/dyci-learned/us-central1/app";
        let fetchLoc = "https://us-central1-dyci-learned.cloudfunctions.net/app";
        let fetchURL = fetchLoc + "/vid?id=" + urlSlice2[0] + "&data=" + userToken.encrypted;
        data.video = fetchURL;
        //console.log("object: ", data)
        // let fetchURL = window.location.origin + "/getFile";
        // let urlfetch = await fetchVid(fetchURL,idToken,URLdecode);
        // //console.log("fetch ret: ", urlfetch);

        // data.video = urlfetch.fileURL;

        // //console.log(
        //     "Get single File ",
        //     GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        // );
        // return GetData.docs.map((res) => res.data());
        // return GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        return data;
    } catch (error) {
        //console.log("Errors", error);
    }
}
export const getBTData = async (docid) => {
    try {
        const docRef = doc(db, "bits-and-tips", docid);
        const GetData = await getDoc(docRef);
        let data = GetData.data();

        let urlSlice1 = data.video.split("dyci-learned.appspot.com/o/")
        let urlSlice2 = urlSlice1[1].split("?alt");
        //console.log("slice URL: ", urlSlice2[0]);
        let URLdecode = decodeURIComponent(urlSlice2[0]);
        //console.log("decode URL: ", URLdecode);
        //console.log("ret data:", data);

        let userToken = await fetchToken();
        let fetchFile = "https://us-central1-dyci-learned.cloudfunctions.net/app";
        let fetchURL = fetchFile + "/vid?id=" + urlSlice2[0] + "&data=" + userToken.encrypted;
        data.video = fetchURL;
        // //console.log(
        //     "Get single File ",
        //     GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        // );
        // return GetData.docs.map((res) => res.data());
        // return GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        return data;
    } catch (error) {
        //console.log("Errors", error);
    }
}
export const getAnnData = async (docid) => {
    try {
        const docRef = doc(db, "announcement", docid);
        const GetData = await getDoc(docRef);
        let data = GetData.data();
        // //console.log(
        //     "Get single File ",
        //     GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        // );
        // return GetData.docs.map((res) => res.data());
        // return GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        return data;
    } catch (error) {
        //console.log("Errors", error);
    }
}
export const getAnnDataAlt = async (docid) => {
    try {
        const docRef = doc(db, "announcement", docid);
        const GetData = await getDocs(
            query(
                collection(db, "announcement"),
                where("docid", "==", docid)
            )
        );
        // //console.log(
        //     "Get single File ",
        //     GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        // );
        // return GetData.docs.map((res) => res.data());
        // return GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
}
export const getNewVwData = async (docid) => {
    try {
        const docRef = doc(db, "new", docid);
        const GetData = await getDoc(docRef);
        let data = GetData.data();
        let urlSlice1 = data.video.split("dyci-learned.appspot.com/o/")
        let urlSlice2 = urlSlice1[1].split("?alt");
        //console.log("slice URL: ", urlSlice2[0]);
        let URLdecode = decodeURIComponent(urlSlice2[0]);
        //console.log("decode URL: ", URLdecode);
        //console.log("ret data:", data);

        let userToken = await fetchToken();
        let fetchFile = "https://us-central1-dyci-learned.cloudfunctions.net/app";
        let fetchURL = fetchFile + "/vid?id=" + urlSlice2[0] + "&data=" + userToken.encrypted;
        data.video = fetchURL;
        // //console.log(
        //     "Get single File ",
        //     GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        // );
        // return GetData.docs.map((res) => res.data());
        // return GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        return data;
    } catch (error) {
        //console.log("Errors", error);
    }
}
export const fetchFileCheck = async (dir, type) => {
    const idToken = await auth.currentUser.getIdToken(/* forceRefresh */ false).then(function (idToken) {
        // Send token to your backend via HTTPS
        // ...
        return idToken;
    }).catch(function (error) {
        // Handle error
    });
    // let userToken = await fetchToken();
    // let fetchFile = window.location.origin + "/check";
    let fetchFile = "https://us-central1-dyci-learned.cloudfunctions.net/app/check";
    // let fetchFile = "http://127.0.0.1:5001/dyci-learned/us-central1/app/check";

    const response = await fetch(fetchFile, {
        method: "POST", // *GET, POST, PUT, DELETE, etc.
        // mode: "cors", // no-cors, *cors, same-origin
        // cache: "no-cache", // *default, no-cache, reload, force-cache, only-if-cached
        // credentials: "include", // include, *same-origin, omit
        // redirect: 'follow',
        headers: {
            "Content-Type": "application/json",
            // 'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: JSON.stringify({ accessToken: idToken, dir: dir, type: type }), // body data type must match "Content-Type" header
    });
    return response.json();
}
export const getURL = async (dir, type) => {
    // let refdir = ref(storage, dir);
    // browser.cookies.set('actoken', token, {
    //     domain: window.location.hostname,
    //     expire: 1 / 24, // One hour
    //     path: '/',
    //     secure: false // <-- false here when served over HTTP
    // });
    let fileCheck = await fetchFileCheck(dir, type);
    //console.log("resdata: ", fileCheck)

    // const idToken = await auth.currentUser.getIdToken(/* forceRefresh */ false).then(function (idToken) {
    //     // Send token to your backend via HTTPS
    //     // ...
    //     return idToken;
    // }).catch(function (error) {
    //     // Handle error
    // });
    let fileLoc = "https://us-central1-dyci-learned.cloudfunctions.net/app/file?id="
    // let fileLoc = "http://127.0.0.1:5001/dyci-learned/us-central1/app/file?id="

    // let fetchURL = window.location.origin + "/check?token=" + idToken + "&dir=" + dir + "&type=" + type;
    let fetchURL = fileLoc + fileCheck.encrypted;
    // const newMetadata = {
    //     cacheControl: 'no-cache, no-store, must-revalidate'
    // };

    // function progress({ loaded, total }) {
    //     let dataper = Math.round(loaded / total * 100) + '%';
    //     //console.log("dataper: ", dataper);
    // }

    // Update metadata properties
    // await updateMetadata(refdir, newMetadata)
    //     .then(async (metadata) => {
    //         // //console.log("metadata: ", metadata);
    //         if (type == "pdf") {
    //             refdata = getBlob(refdir);
    //             // //console.log("loading: ", refdata);
    //         } else {
    //             refdata = getDownloadURL(refdir);
    //         }
    //     }).catch((error) => {
    //         // Uh-oh, an error occurred!
    //     });
    let refdata;

    // if (type == "pdf") {
    //     // refdata = getBlob(refdir);
    //     const response = await fetch(fetchURL);
    //     const blob = await response.blob();
    //     refdata = blob;
    //     //console.log("loading: ", refdata);
    // }
    // else {
    //     // refdata = getDownloadURL(refdir);
    //     const response = await fetch(fetchURL);
    //     const blob = await response.json();
    //     // return blob;
    //     refdata = blob.fileURL;
    // }
    // const response = await fetch(fetchURL);
    // const url = await response.json();
    // let refdata = url.url;
    // //console.log("obj url: ".refdata);
    // if (type == "pdf") {
    //     const response = await fetch(fetchURL);
    //     const blob = await response.blob();
    //     refdata = blob;
    //     //console.log("loading: ", refdata);
    // }
    // else {
    //     refdata = fetchURL;
    // }
    refdata = fetchURL;

    //console.log("obj url: ", refdata);


    // let reflink = getDownloadURL(ref(storage, dir));
    // fetch(reflink)
    //     .then(res => res.blob()) // Gets the response and returns it as a blob
    //     .then(blob => {
    //         // Here's where you get access to the blob
    //         // And you can use it for whatever you want
    //         // Like calling ref().put(blob)

    //         // Here, I use it to make an image appear on the page
    //         refdata = URL.createObjectURL(blob);
    //     });
    // //console.log("blob: ", refdata);
    return refdata;
}

export const getCat = async () => {
    try {
        const GetData = await getDocs(collection(db, "categories"));

        return GetData.docs.map((res) => res.data());
    } catch (error) {
        //console.log("Errors", error);
    }
}

export const getCatRandom = async () => {
    try {
        // const GetData = await getDocs(collection(db, "categories"));
        // function getRandomInt(max) {
        //     return Math.floor(Math.random() * max);
        // }
        // let dataf = [];
        // GetData.docs.map(element => {
        //     //console.log(element.data())
        //     let data = {
        //         id: element.id,
        //         name: element.data().name
        //     }
        //     dataf.push(data);
        // });
        let curDateSec = Timestamp.now().seconds;
        let tm = curDateSec * 1000;
        const start = new Date(tm);

        let checkPR = await getCountFromServer(
            query(
                collection(db, "new"),
                where("start", "<=", start),
                where("end", ">=", start)
            )
        );
        //console.log('checkPR count: ', checkPR.data().count);



        // let prepick = ["Languages", "Mathematics", "Science & Technology", "Social Sciences", "Culture Art & Sports", "Character Values Formation", "Business & Management", "Information Communication Technology"];

        let prepick = [];
        const Getprepick = await getDocs(
            query(collection(db, "categories"), where("show", "==", true))
        );
        Getprepick.docs.map((res) => {
            let data = res.data();
            prepick.push(data.name);
        })

        let finalpick = [];
        let numsel = [];
        let forcheck = 0;
        if (checkPR.data().count > 0) {
            let dataref = {
                id: "Premiere",
                name: "Premiere"
            }
            finalpick.push(dataref);
        }
        prepick.forEach(element => {
            let dataref = {
                id: element,
                name: element
            }
            finalpick.push(dataref);
        });
        // for (let index = 0; index < 5;) {
        //     let radnum = getRandomInt(dataf.length);
        //     if (!(numsel.includes(radnum))) {
        //         let picking = dataf[radnum];
        //         if (picking) {
        //             if (!(finalpick.includes(picking))) {
        //                 finalpick.push(picking);
        //                 index++;
        //             }
        //         }
        //     }
        //     forcheck++;
        //     if (forcheck >= dataf.length) {
        //         break;
        //     }
        // }
        //console.log("pick lenght: ", finalpick);
        //console.log("final: ", finalpick)
        //console.log(
        //     "GetRandomVid ",
        //     finalpick
        // );


        return finalpick;
    } catch (error) {
        //console.log("Errors", error);
    }
}

export const getFileBySearch = async (val) => {
    const SplitInSpace = val.toLowerCase().split(" ");
    const SplitInLetters = val.toLowerCase().replace(" ", "").split("");

    if (SplitInSpace.length > 30) {
        SplitInSpace.length = 30;
    }
    if (SplitInLetters.length > 30) {
        SplitInLetters.length = 30;
    }
    const docSnap = await getDocs(
        query(
            collection(db, "documents"),
            or(
                and(
                    where("search_string", ">=", val.toLowerCase()),
                    where("search_string", "<=", val.toLowerCase() + "\uf8ff")
                ),
                // disabled due to inaccuracy
                // and(
                //     where("search_string_arr", "array-contains-any", SplitInSpace)
                // ),
                // and(
                //     where("search_string_arr_unq", "array-contains-any", SplitInLetters)

                // )
            )

        )
    );
    //console.log("search res: ", docSnap.docs.map((res) => res.data()));

    return docSnap.docs.map((res) => res.data());
}

export const GetRandomVid = async (tags, docid) => {
    try {
        //console.log("Find tags: ", tags);
        function getRandomInt(max) {
            return Math.floor(Math.random() * max);
        }
        const GetData = await getDocs(
            query(
                collection(db, "views"),
                where("tags", "array-contains-any", tags),
                limit(30)
            )
        );
        let dataf = [];
        GetData.docs.map(res => {
            let datah = res.data();
            dataf.push(datah);
        });
        let finalpick = [];
        let numsel = []
        let forcheck = 0;
        for (let index = 0; index < 10;) {
            let radnum = getRandomInt(30);
            if (!(numsel.includes(radnum))) {
                let picking = dataf[radnum];
                if (picking) {
                    if (picking.id != docid) {
                        if (!(finalpick.includes(picking))) {
                            finalpick.push(picking);
                            index++;
                        }
                    }
                }
            }
            forcheck++;
            if (forcheck >= 30) {
                break;
            }
        }
        //console.log("pick lenght: ", finalpick);
        //console.log("final: ", finalpick)
        //console.log(
        //     "GetRandomVid ",
        //     finalpick
        // );
        return finalpick;
    } catch (error) {
        //console.log("Errors", error);
    }
}

let retryInd = 0;
let lastSet;
let haveRes = false;
let srchdata;
export const SearchVid = async (sortBy, selFilter, sortType, srcIndex, vidsrcbar) => {
    let resetSrch = JSON.parse(localStorage.getItem("resetSrch"));
    if (resetSrch) {
        retryInd = 0;
        localStorage.setItem("resetSrch", false);
        haveRes = false;
        srchdata = "";
    }
    let sort;
    let sel;
    let srtType;
    let srchIndex;
    let search;
    if (retryInd == 0) {
        srchdata = {
            sort: sortBy,
            sel: selFilter,
            srtType: sortType,
            srchIndex: srcIndex,
        }
        if (vidsrcbar) {
            if (vidsrcbar.length > 0) {
                srchdata.search = vidsrcbar;
            }
        }
        sort = sortBy;
        sel = selFilter;
        srtType = sortType;
        srchIndex = srcIndex;
        search = vidsrcbar;
    } else if (srcIndex != srchdata.srchIndex) {
        srchdata.srchIndex = srcIndex;
    }
    else {
        sort = srchdata.sort;
        sel = srchdata.sel;
        srtType = srchdata.srtType;
        srchIndex = srchdata.srchIndex;
        search = srchdata.search;
    }
    try {
        let conditions = [];
        let Subconditions = [];
        if (search) {
            if (search.length > 0 && (retryInd == 0 || retryInd == 2 || retryInd == 3)) {
                Subconditions.push(
                    where("search_string", ">=", search.toLowerCase())
                );
                Subconditions.push(
                    where("search_string", "<=", search.toLowerCase() + "\uf8ff")
                );
            } else {
                Subconditions.push(
                    where("search_string", ">=", "")
                );
                Subconditions.push(
                    where("search_string", "<=", "\uf8ff")
                );
            }
        }

        if (sel.length > 0) {
            Subconditions.push(where("tags", "array-contains-any", sel));
        } else {
            if (search && (retryInd == 0 || retryInd == 1)) {
                if (search.length > 0) {
                    let wordsplit = search.toLowerCase().split(",");
                    if (wordsplit.length > 30) {
                        wordsplit.length = 30;
                    }
                    //remove excess space
                    wordsplit.forEach(element => {
                        element = element.trim();
                    });
                    Subconditions.push(
                        where("keywords", "array-contains-any", wordsplit)
                    );
                }
            }
        }

        if (Subconditions.length > 0) {
            conditions.push(and(...Subconditions))
        }

        if (sort == "Date") {
            if (srtType == "desc") {
                conditions.push(orderBy("date", srtType));
            } else {
                conditions.push(orderBy("date"));
            }
        } else if (sort == "viewCount") {
            if (srtType == "desc") {
                conditions.push(orderBy("count", srtType));
            } else {
                conditions.push(orderBy("count"));
            }
        } else if (sort == "Title") {
            if (srtType == "desc") {
                conditions.push(orderBy("title", srtType));
            } else {
                conditions.push(orderBy("title"));
            }
        }


        if (srchIndex > 0) {
            conditions.push(startAfter(lastSet));
            conditions.push(limit(10));
            if (lastSet === undefined) {
                return false;
            }
        } else {
            conditions.push(limit(10));
        }
        //console.log("conditions: ", ...conditions);

        const GetData = await getDocs(
            query(
                collection(db, "views"),
                ...conditions
            )
        );

        lastSet = GetData.docs[GetData.docs.length - 1];
        if (GetData.docs.length == 0 && haveRes == false) {
            haveRes = false;
        } else {
            haveRes = true;
        }

        //console.log("retryInd: ", retryInd);
        //console.log("haveRes: ", haveRes);
        //console.log("len: ", GetData.docs.length);
        //console.log("srchdata: ", srchdata);
        //console.log(
        //     "Search: ",
        //     GetData.docs.map((res) => res.data())
        // );

        if (!haveRes && retryInd == 0) {
            if (sel.length > 0) {
                retryInd = 4;
            } else {
                retryInd = 1;
            }

            //console.log("retry")
            return SearchVid(sort, sel, srtType, srchIndex, search);

        } else if (!haveRes && retryInd == 1) {

            retryInd = 2;
            //console.log("retry1")
            return SearchVid(sort, sel, srtType, srchIndex, search);

        } else if (!haveRes && retryInd == 2) {
            retryInd = 3;
            //console.log("retry2")
            return SearchVid(sort, sel, srtType, srchIndex, search);
        } else {
            if (lastSet === undefined) {
                return false;
            }
            return GetData.docs.map((res) => res.data());
        }
    } catch (error) {
        //console.log("Errors", error);
    }
}

export const GetRandomBT = async (tags, docid) => {
    try {
        //console.log("Find tags: ", tags);
        function getRandomInt(max) {
            return Math.floor(Math.random() * max);
        }
        const GetData = await getDocs(
            query(
                collection(db, "bits-and-tips"),
                where("tags", "array-contains-any", tags),
                limit(30)
            )
        );
        let dataf = [];
        GetData.docs.map(res => {
            let datah = res.data();
            dataf.push(datah);
        });
        let finalpick = [];
        let numsel = []
        let forcheck = 0;
        for (let index = 0; index < 10;) {
            let radnum = getRandomInt(30);
            if (!(numsel.includes(radnum))) {
                let picking = dataf[radnum];
                if (picking) {
                    if (picking.id != docid) {
                        if (!(finalpick.includes(picking))) {
                            finalpick.push(picking);
                            index++;
                        }
                    }
                }
            }
            forcheck++;
            if (forcheck >= 30) {
                break;
            }
        }
        //console.log("pick lenght: ", finalpick);
        //console.log("final: ", finalpick)
        //console.log(
        //     "GetRandomBT ",
        //     finalpick
        // );
        return finalpick;
    } catch (error) {
        //console.log("Errors", error);
        return false;
    }
}

export const getVidbyTag = async (tag) => {
    try {
        //console.log("Find tags: ", tag);
        //console.log("Find tags: ", tag[0]);

        function getRandomInt(max) {
            return Math.floor(Math.random() * max);
        }
        let GetData;
        let tm = Timestamp.now().seconds * 1000;
        const start = new Date(tm);
        const end = new Date(tm);


        // const end = new Date();
        // end.setHours(23, 59, 59, 999);

        //console.log("DS:", start);
        //console.log("DE:", end);

        if (tag[0].toString() == "Premiere") {
            //console.log("FInding PRE")
            GetData = await getDocs(
                query(
                    collection(db, "new"),
                    where("start", "<=", start),
                    where("end", ">=", start)
                )
            );
        } else {
            GetData = await getDocs(
                query(
                    collection(db, "views"),
                    where("tags", "array-contains-any", tag),
                    limit(10)
                )
            );
        }

        let dataf = [];
        GetData.docs.map(res => {
            let datah = res.data();
            dataf.push(datah);
        });
        let finalpick = [];
        let numsel = []
        let forcheck = 0;
        for (let index = 0; index < 10;) {
            let radnum = getRandomInt(dataf.length);
            if (!(numsel.includes(radnum))) {
                let picking = dataf[radnum];
                if (picking) {
                    if (!(finalpick.includes(picking))) {
                        finalpick.push(picking);
                        index++;
                    }
                }
            }
            forcheck++;
            if (forcheck >= 100) {
                break;
            }
        }
        //console.log("pick lenght: ", finalpick);
        //console.log("final: ", finalpick)
        //console.log(
        //     "GetRandomVid ",
        //     finalpick
        // );
        return finalpick;
    } catch (error) {
        //console.log("Errors", error);
    }
}

export const UpdateVwCount = async (docid, type) => {
    let updatevwRef;
    if (type == "vid" || type == undefined) {
        updatevwRef = doc(db, "views", docid);
    }
    if (type == "bt") {
        updatevwRef = doc(db, "bits-and-tips", docid);
    }
    if (type == "OpNew") {
        updatevwRef = doc(db, "new", docid);
    }

    const docRef = updatevwRef;
    const GetData = await getDoc(docRef);
    let data = GetData.data();

    //console.log("update data: ", data)


    const ct = 1;

    if (data.hasOwnProperty("count")) {
        await updateDoc(updatevwRef, {
            count: increment(1)
        });
    } else {
        await updateDoc(updatevwRef, {
            count: ct
        });
    }

    const GetData2 = await getDoc(docRef);
    let data2 = GetData2.data();
    //console.log("update count: ", data2.count)

    return data2.count;
}

export const getUserData = async () => {
    const auth = getAuth();
    await onAuthStateChanged(auth, async (user) => {
        if (user) {
            const uid = user.uid;
            //console.log("uid: ", uid);

            const GetData = await getDocs(
                query(
                    collection(db, "accounts"),
                    where("uid", "==", uid)
                )
            );


            let usrdata = GetData.docs[0]?.data();

            if (!usrdata) {
                let toast = {
                    type: false,
                    tl: "Deactivated Account",
                    body: "This Account is Deactivated."
                }
                localStorage.setItem("invalidToast", JSON.stringify(toast));
                await logout();
            }

            if (usrdata.hasOwnProperty("photo_url")) {
                const isProd = true;
                if (isProd) {
                    const toDataURL = url => fetch(url)
                        .then(response => response.blob())
                        .then(blob => new Promise((resolve, reject) => {
                            const reader = new FileReader()
                            reader.onloadend = () => resolve(reader.result)
                            reader.onerror = reject
                            reader.readAsDataURL(blob)
                        }))


                    await toDataURL(usrdata.photo_url)
                        .then(dataUrl => {
                            // //console.log('RESULT:', dataUrl)
                            sessionStorage.setItem("pfp", dataUrl);
                        }).catch(() => {
                            //console.log("fetch Failed");
                            sessionStorage.setItem("pfp", usrdata.photo_url);
                        })
                }

                // sessionStorage.setItem("pfp", usrdata.photo_url);
            } else {
                sessionStorage.setItem("pfp", "");
            }
            sessionStorage.setItem("uid", uid);
            sessionStorage.setItem("udt", JSON.stringify(usrdata));
            //console.log("udata: ", GetData.docs[0].id);

            localStorage.setItem("reloadpf", true);
            localStorage.setItem("reloadpfp", true);
        } else {
            // User is signed out
            // ...
        }
    });

}

export const manageList = async (listType, docid) => {
    const auth = getAuth();
    const user = auth.currentUser;
    if (user) {
        const uid = user.uid;
        //console.log("uid: ", uid);
        const GetData = await getDocs(
            query(
                collection(db, "accounts"),
                where("uid", "==", uid)
            )
        );
        let usrdata;
        let docmID;
        GetData.forEach(elm => {
            //console.log("datacheck: ", elm.data());
            usrdata = elm.data();
            docmID = elm.id;
            return;
        });

        //console.log(usrdata.List)
        // let data = GetData.docs[0].data();
        // let docmID = GetData.docs[0].id;

        let usrList = [];

        if (usrdata.hasOwnProperty("List")) {
            usrdata.List.forEach(data => {
                usrList.push(data);
                //console.log("usr List:", data);
            });
        }


        let curDateSec = Timestamp.now().seconds;
        let tm = curDateSec * 1000;

        let datenow = new Date(tm).toLocaleString("en-us", {
            month: "short",
            day: "2-digit",
            year: "numeric",
        });

        if (listType == "remove") {
            let finalarr = usrList.filter(({ uid }) => uid != docid);
            let userRef = doc(db, "accounts", docmID);
            await updateDoc(userRef, {
                List: finalarr
            });
        } else {
            let data = {
                date: datenow,
                uid: docid
            }

            let isAlreadyExist = false;
            usrList.forEach(element => {
                if (element.uid == docid) {
                    isAlreadyExist = true;
                }
            });

            if (!isAlreadyExist) {
                usrList.push(data);
                let userRef = doc(db, "accounts", docmID);
                await updateDoc(userRef, {
                    List: usrList
                });
            }
        }


        //console.log("udata: ", usrdata);

        const GetData2 = await getDocs(
            query(
                collection(db, "accounts"),
                where("uid", "==", uid)
            )
        );
        let data2 = GetData2.docs[0].data();
        // //console.log("Update: ", data2)
        // //console.log(
        //     "Get single File ",
        //     GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        // );
        // return GetData.docs.map((res) => res.data());
        // return GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        return data2;
    }
    // await onAuthStateChanged(auth, async (user) => {


    // });

}

export const getUserList = async () => {
    const uid = sessionStorage.getItem("uid");
    const GetData = await getDocs(
        query(collection(db, "accounts"), where("uid", "==", uid))
    );
    let usrdata;
    let docmID;
    GetData.forEach((elm) => {
        //console.log("datacheck: ", elm.data());
        usrdata = elm.data();
        docmID = elm.id;
        return;
    });
    // //console.log(
    //     "Get single File ",
    //     GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
    // );
    // return GetData.docs.map((res) => res.data());
    // return GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
    return usrdata.List;
};

export const getListVideo = async (docid) => {
    try {
        const docRef = doc(db, "views", docid);
        const GetData = await getDoc(docRef);
        let data = GetData.data();
        // //console.log(
        //     "Get single File ",
        //     GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        // );
        // return GetData.docs.map((res) => res.data());
        // return GetData.docs.map((res) => { let data = {data: res.data(), id: res.id}; return data})
        return data;
    } catch (error) {
        //console.log("Errors", error);
    }
};
// window.addEventListener("load", () => {
//     const auth = getAuth();
//     onAuthStateChanged(auth, async (user) => {
//         if (user) {
//             //console.log("Rest Test");
//             let fetchURL = window.location.origin + "/check";
//             auth.currentUser.getIdToken(/* forceRefresh */ true).then(async function (idToken) {
//                 // Send token to your backend via HTTPS
//                 // ...
//                 const response = await fetch(fetchURL, {
//                     method: "POST", // *GET, POST, PUT, DELETE, etc.
//                     mode: "same-origin", // no-cors, *cors, same-origin
//                     cache: "no-cache", // *default, no-cache, reload, force-cache, only-if-cached
//                     credentials: "same-origin", // include, *same-origin, omit
//                     headers: {
//                         "Content-Type": "application/json",
//                         // 'Content-Type': 'application/x-www-form-urlencoded',
//                     },
//                     body: JSON.stringify({ accessToken: idToken }), // body data type must match "Content-Type" header
//                 });
//             }).catch(function (error) {
//                 // Handle error
//             });
//         } else {

//         }
//     });

// });

// export async function GetUserToken() {
//     const auth = getAuth();
//     // const { currentUser } = auth;
//     // const token = await auth.currentUser.getIdToken();
//     // const token = await getIdToken(currentUser)
//     return await auth.currentUser?.getIdToken();;
// }

//Fetch Test
// export async function testGetFile() {
//     let idToken = await GetUserToken();
//     // idToken.toString();
//     //console.log("idToken: ", idToken);
//     let fetchURL = window.location.origin + "/getFile";

//     const response = await fetch(fetchURL, {
//         method: "POST", // *GET, POST, PUT, DELETE, etc.
//         mode: "same-origin", // no-cors, *cors, same-origin
//         cache: "no-cache", // *default, no-cache, reload, force-cache, only-if-cached
//         credentials: "same-origin", // include, *same-origin, omit
//         headers: {
//             "Content-Type": "application/json",
//             // 'Content-Type': 'application/x-www-form-urlencoded',
//         },
//         body: JSON.stringify({ accessToken: idToken }), // body data type must match "Content-Type" header
//     })
//     return response.json();
// }

export const checkuser = async () => {
    const auth = getAuth();
    onAuthStateChanged(auth, async (user) => {
        if (user) {
            //console.log("OK");
            await getUserData();
            let linkCheck = window.location.pathname.split("/");
            // //console.log("linkCheck: ", linkCheck);
            // //console.log("origin: ", window.location.origin);

            if (linkCheck[1] != "main") {
                // window.history.pushState(null, "", "/main/");
                window.history.replaceState(null, "", "/main/");
                window.location = "/main/";

            }
        } else {
            // await login();//for now
            let linkCheck = window.location.pathname.split("/");
            //console.log("linkCheck: ", linkCheck);
            if (linkCheck[1] != "") {
                // window.history.pushState(null, "", "/");
                window.history.replaceState(null, "", "/");
                window.location = "/";
            }

        }
    });
}

export const checkuserValidity = async () => {
    const auth = getAuth();
    onAuthStateChanged(auth, async (user) => {
        if (user) {
            //console.log("OK");
            await getUserData();
        } else {
            // await login();//for now
            let linkCheck = window.location.pathname.split("/");
            //console.log("linkCheck: ", linkCheck);
            if (linkCheck[1] != "") {
                window.history.replaceState(null, "", "/");
                // window.location = "/";
            }

        }
    });
}

export const UpdateProfile = async (data) => {
    const auth = getAuth();
    await onAuthStateChanged(auth, async (user) => {
        if (user) {
            const uid = user.uid;
            //console.log("uid: ", uid);

            const GetData = await getDocs(
                query(
                    collection(db, "accounts"),
                    where("uid", "==", uid)
                )
            );
            let usrdata = GetData.docs[0].data();
            let docID = GetData.docs[0].id;

            let updData = {
                first_Name: data.fn,
                middle_Name: data.mn,
                last_Name: data.ln,
                suffix: data.sn,
            }
            if (data.hasOwnProperty("src")) {
                let uid = usrdata.uid;
                let dir = "profile/" + uid + "/" + uid;
                const imgRef = ref(storage, dir);
                await uploadBytes(imgRef, data.src).then((snapshot) => {
                    // //console.log("Uploaded a blob or file!");
                });

                let purl;
                purl = await getDownloadURL(imgRef);
                // //console.log("purl: ", purl);
                // //console.log("docid: ", docid);
                updData.photo_url = purl;
            }

            await updateDoc(doc(db, "accounts", docID), updData);

            let toast = {
                type: true,
                tl: "Profile",
                body: "Profile Updated Successfully."
            }

            const GetData2 = await getDocs(
                query(
                    collection(db, "accounts"),
                    where("uid", "==", uid)
                )
            );
            let usrdata2 = GetData2.docs[0].data();

            if (usrdata2.hasOwnProperty("photo_url")) {
                const isProd = true;
                if (isProd) {
                    const toDataURL = url => fetch(url)
                        .then(response => response.blob())
                        .then(blob => new Promise((resolve, reject) => {
                            const reader = new FileReader()
                            reader.onloadend = () => resolve(reader.result)
                            reader.onerror = reject
                            reader.readAsDataURL(blob)
                        }))


                    await toDataURL(usrdata2.photo_url)
                        .then(dataUrl => {
                            //console.log('RESULT:', dataUrl)
                            sessionStorage.setItem("pfp", dataUrl);
                        }).catch(() => {
                            //console.log("fetch Failed");
                            sessionStorage.setItem("pfp", usrdata2.photo_url);
                        })
                    // sessionStorage.setItem("pfp", usrdata2.photo_url);

                }

                sessionStorage.setItem("uid", uid);
            }
            sessionStorage.setItem("udt", JSON.stringify(usrdata2));

            localStorage.setItem("reloadpf", true);
            localStorage.setItem("reloadpfp", true);

            localStorage.setItem("tst", JSON.stringify(toast));

        } else {
            // User is signed out
            // ...
        }
    });

}
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}
export const UpdatePass = async (data) => {
    const auth = getAuth();
    const newPassword = data.np;
    onAuthStateChanged(auth, (user) => {
        if (user) {
            updatePassword(user, newPassword)
                .then(() => {
                    // Update successful.
                    let toast = {
                        type: true,
                        tl: "Password Changed",
                        body: "Password Updated Successfully."
                    }
                    localStorage.setItem("tst", JSON.stringify(toast));
                })
                .catch((error) => {
                    // An error ocurred
                    // ...
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    //console.log(errorCode);
                    //console.log(errorMessage);
                    let errorfeed = "";
                    let arr = errorCode.split("/");
                    let arr2 = arr[1].split("-");
                    //console.log(arr2);
                    arr2.forEach((element) => {
                        errorfeed += " " + capitalizeFirstLetter(element);
                    });
                    if (errorCode == "auth/requires-recent-login") {
                        errorfeed += ". Please Relogin and then change password";
                    }
                    let toast = {
                        type: false,
                        tl: "Error",
                        body: errorfeed
                    }
                    localStorage.setItem("tst", JSON.stringify(toast));
                });
        } else {
            //console.log("invalid");
        }
    });
}

export const requestReset = async (email) => {
    const auth = getAuth();
    sendPasswordResetEmail(auth, email)
        .then(() => {
            // Password reset email sent!
            // ..
            //console.log("success")
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            //console.log(errorMessage)
            // ..
        });
}

export const login = async (un, pass) => {
    const auth = getAuth();
    let status;
    await setPersistence(auth, browserSessionPersistence)
        .then(() => {
            // Existing and future Auth states are now persisted in the current
            // session only. Closing the window would clear any existing state even
            // if a user forgets to sign out.
            // ...
            // New sign-in will be persisted with session persistence.
            // return signInWithEmailAndPassword(auth, email, password);
            signInWithEmailAndPassword(auth, un, pass)
                .then(async (userCredential) => {
                    // Signed in 
                    const user = userCredential.user;
                    //console.log("login: ", user);
                    await checkuser();
                    // let toast = {
                    //     type: true,
                    //     tl: "Success",
                    //     body: "Redirecting, Please Wait."
                    // }
                    // localStorage.setItem("tst", JSON.stringify(toast));
                    // ...
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;

                    let errorfeed = "";
                    let arr = errorCode.split("/");
                    let arr2 = arr[1].split("-");
                    //console.log(arr2);
                    arr2.forEach((element) => {
                        errorfeed += " " + capitalizeFirstLetter(element);
                    });
                    let toast = {
                        type: false,
                        tl: "Error",
                        body: errorfeed
                    }
                    localStorage.setItem("tst", JSON.stringify(toast));
                });
        })
        .catch((error) => {
            // Handle Errors here.
            const errorCode = error.code;
            const errorMessage = error.message;
        });

}
export const loginShareModal = async (un, pass) => {
    const auth = getAuth();
    let status;
    await setPersistence(auth, browserSessionPersistence)
        .then(() => {
            // Existing and future Auth states are now persisted in the current
            // session only. Closing the window would clear any existing state even
            // if a user forgets to sign out.
            // ...
            // New sign-in will be persisted with session persistence.
            // return signInWithEmailAndPassword(auth, email, password);
            signInWithEmailAndPassword(auth, un, pass)
                .then(async (userCredential) => {
                    // Signed in 
                    const user = userCredential.user;
                    //console.log("login: ", user);
                    await getUserData();
                    // let toast = {
                    //     type: true,
                    //     tl: "Success",
                    //     body: "Redirecting, Please Wait."
                    // }
                    // localStorage.setItem("tst", JSON.stringify(toast));
                    // ...
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;

                    let errorfeed = "";
                    let arr = errorCode.split("/");
                    let arr2 = arr[1].split("-");
                    //console.log(arr2);
                    arr2.forEach((element) => {
                        errorfeed += " " + capitalizeFirstLetter(element);
                    });
                    let toast = {
                        type: false,
                        tl: "Error",
                        body: errorfeed
                    }
                    localStorage.setItem("tst", JSON.stringify(toast));
                });
        })
        .catch((error) => {
            // Handle Errors here.
            const errorCode = error.code;
            const errorMessage = error.message;
        });

}
export const logout = async () => {
    const auth = getAuth();
    signOut(auth).then(async () => {
        // Sign-out successful.
        history.replaceState(null, "", "/");
        // localStorage.clear();
        localStorage.removeItem("dir");
        localStorage.removeItem("navStatus");
        localStorage.removeItem("changeFrame");
        localStorage.removeItem("reloadpf");
        localStorage.removeItem("isDragging");
        localStorage.removeItem("reloadpfp");
        localStorage.removeItem("resetvidcon");
        localStorage.removeItem("toggleBack");
        localStorage.removeItem("resetSrch");

        sessionStorage.clear();
        await checkuser();
    }).catch((error) => {
        // An error happened.
    });
}
// logout();
