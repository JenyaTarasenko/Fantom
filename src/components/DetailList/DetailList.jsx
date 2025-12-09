// import home from "../../assets/image/home.svg";
// import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Breadcrumbs from '../Breadcrumbs/Breadcrumbs';
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { fetchProject } from "../../store/projectSlice";
import { useEffect } from "react";

function DetailList() {
    const { slug } = useParams();
    const dispatch = useDispatch();
    const { data: project, loading, error } = useSelector((state) => state.project);

    useEffect(() => {
        dispatch(fetchProject(slug));
    }, [slug, dispatch]);

    // useEffect(() => {
    //     fetch(`http://127.0.0.1:8001/api/project/${slug}`)
    //         .then(response => {
    //             if (!response.ok) {
    //                 throw new Error('Network response was not ok');
    //             }
    //             return response.json();
    //         })
    //         .then(data => setProject(data))
    //         .catch(error => setError(error));
    // }, [slug]);

    return (
        <div>
            <Breadcrumbs />
            {project ? (
                <div className="flex flex-row px-5 gap-5 mt-10 flex-wrap justify-center">
                    {/* <motion.img src={project.image} alt="" className="w-full max-w-[700px] h-auto px-2" /> */}
                    <motion.img
                        src={project.image}
                        alt={project.name}
                        className="w-full sm:w-[700px] h-auto object-cover px-2"
                        initial={{ opacity: 0, y: 50 }} // стартовая позиция
                        animate={{ opacity: 1, y: 0 }}  // конечная позиция
                        transition={{ duration: 1.5 }}  // время анимации
                    />
                    <div className="flex flex-col max-w-[400px]">
                        <h1 className="lg:text-7xl text-5xl font-semibold ">{project.name}</h1>
                        <p className="text-xl mt-5 uppercase ">{project.description}</p>
                    </div>
                </div>
            ) : (
                <p>Project not found</p>
            )}

        </div>
    );
}
export default DetailList;