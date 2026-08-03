import { useState, useEffect } from "react";
import { collection, doc, getDoc, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../services/firebase";

export function useProjects() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchProject() {
            try {
                const projectRef = collection(db, "projects");
                const q = query(projectRef, orderBy("order", "asc"));
                const querySnapshot = await getDocs(q);

                const projectData = querySnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));

                setData(projectData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProject();
    }, []);

    return {data, loading, error};
}

export function useProject(projectId) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!projectId) return;

        async function fetchProject() {
            setLoading(true);
            try {
                const snap = await getDoc(doc(db, "projects", projectId));
                if (snap.exists()) {
                    setData({ id:snap.id, ...snap.data() });
                } else {
                    setError("Project not found");
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProject();
    }, [projectId]); 

    return {data, loading, error};
}