

import { createBrowserRouter, Navigate } from "react-router-dom";
import Header from "../components/Header";
import Auth from "./Authentication/Auth";
import Homelayout from "../Homelayout/Homelayout";
import News from "../components/News";

const routes = createBrowserRouter(
    [
        {
            path: '/',
            element: <Homelayout></Homelayout>,
            children: [
                {

                    path: '',
                    element: <Navigate to='/category/01'></Navigate>
                },
                {
                    path: '/category/:id',
                    loader: ({ params }) => fetch(`https://openapi.programming-hero.com/api/news/category/${params.id}`),
                    element: <News></News>
                }
            ]
        },
        {
            path: '/auth',
            element: <Auth></Auth>
        },
        {
            path: '*',
            element: <h1>404 not found</h1>
        }
    ]
)


export default routes;