import { db, auth, app, storage } from "./main/db/firestore.js";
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
    endBefore
} from 'https://www.gstatic.com/firebasejs/10.12.1/firebase-firestore.js';
import { signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword, setPersistence, browserSessionPersistence, sendEmailVerification }
    from 'https://www.gstatic.com/firebasejs/10.12.1/firebase-auth.js';

export const GetByEmail = async (email) => {
    try {
        const GetData = await getDocs(query(collection(db, "accounts"), where("email", "==", email)));
        return GetData.docs.map((res) => res.data().email);
    } catch (error) {
        console.log("Errors", error);
    };
};

export const GetByEmailFromPool = async (email) => {
    try {
        const GetData = await getDocs(query(collection(db, "email_pool"), where("email", "==", email)));
        return GetData.docs.map((res) => res.data().email);
    } catch (error) {
        console.log("Errors", error);
    };
};
export const GetByLRN = async (lrn) => {
    try {
        const GetData = await getDocs(query(collection(db, "accounts"), where("LRN", "==", lrn)));
        return GetData.docs.map((res) => res.data().LRN);
    } catch (error) {
        console.log("Errors", error);
    };
};
export const GetAcademic = async (lrn) => {
    try {
        const GetData = await getDocs(query(collection(db, "academic")));

        const _data = {};
        const docs = GetData.docs;

        for (const doc of docs) {
            const data = doc.data();
            const grade = data.grade_level;
            if (!_data?.[grade]) {
                _data[grade] = [];
            };
            _data[grade].push(data.section);
        };


        return _data;
    } catch (error) {
        console.log("Errors", error);
    };
};
export const RegisterAcount = (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            const email = data?.email;
            const password = data?.password;
            await createUserWithEmailAndPassword(auth, email, password)
                .then(async (userCredential) => {
                    const _userCredential = { ...userCredential };
                    delete data["confirm-password"];
                    delete data["password"];
                    data["uid"] = _userCredential.user.uid;
                    const coll = collection(db, "accounts");
                    await addDoc(coll, data)
                        .then(async (docRef) => {
                            const document = await getDoc(docRef);
                            await updateDoc(docRef, { id: document.id })
                                .then(async () => {
                                    await sendEmailVerification(auth.currentUser, {

                                        url: 'http://localhost:3001/',
                                        handleCodeInApp: true,
                                    }).then(() => {
                                        sessionStorage.removeItem("firebase:authUser:AIzaSyAxEfFqAW1krRg7zAqFyx61cMF0rmkmBcA:[DEFAULT]");
                                        resolve();
                                    }).catch((error) => {
                                        throw new Error(error);
                                    });
                                })
                                .catch((error) => {
                                    throw new Error(error);
                                });
                        })
                        .catch((error) => {
                            throw new Error(error);
                        });
                })
                .catch((error) => {
                    throw new Error(error);
                });
        } catch (error) {
            reject(error);
        }
    })
};

export const RequestAcount = (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            const coll = collection(db, "request_user");
            await addDoc(coll, data)
                .then(async (docRef) => {
                    const document = await getDoc(docRef);
                    await updateDoc(docRef, { id: document.id })
                        .then(async () => {
                            await getDoc(docRef).then((snapshot) => {
                                resolve({ ref: docRef, document: snapshot });
                            })
                        })
                        .catch((error) => {
                            throw new Error(error);
                        });
                })
                .catch((error) => {
                    throw new Error(error);
                });
        } catch (error) {
            reject(error);
        };
    })
};