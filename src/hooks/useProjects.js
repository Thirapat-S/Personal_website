import { useState, useEffect } from "react";
import { collection, doc, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../services/firebase";

export function useProjects() {
    const [projects, setProjects] = useState([]);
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

                setProjects(projectData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProject();
    }, []);

    return {projects, loading, error};
}