import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects } from '../../store/projectsSlice';

function ListProduct() {
    const dispatch = useDispatch();
    const { data: projects, loading, error } = useSelector((state) => state.projects);

    useEffect(() => {
        dispatch(fetchProjects());
    }, [dispatch]);

    if (loading) return <div className="text-center py-10 text-white">Загрузка...</div>;
    if (error) return <div className="text-center py-10 text-red-500">Ошибка: {error}</div>;
    // const [projects, setProjects] = useState([]);
    // useEffect(() => {
    //     fetch('http://127.0.0.1:8001/api/project/')
    //         .then(res => {
    //             console.log('Status:', res.status);
    //             return res.json()
    //         })
    //         .then(data => setProjects(data))
    //         .catch(err => console.error(err))
    // }, []);
    return (

        <div className="flex flex-wrap justify-center gap-5 bg-black py-5 px-5">

            {projects.map(project => (
                <Link to={`/project/${project.slug}`}
                    key={project.id}
                    className="w-full sm:w-[48%] h-auto object-cover transform transition-transform duration-300 hover:scale-105"
                >
                    <img src={project.image}
                        alt={project.name} />
                </Link>
            ))}

        </div>
    );
}
export default ListProduct;