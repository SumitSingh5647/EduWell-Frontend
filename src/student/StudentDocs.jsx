import { useSelector } from "react-redux"
import { useEffect, useRef, useState } from "react";
import webService , {SERVER} from '../services/WebService';
import './Queries.css';

export default function StudentDocs() 
{
    const user = useSelector(store => store.userinfo.value);
      const [docs,setDocs] = useState([]);

        const loadDocs = async()=>
        {
            const response = await webService.getCallWithToken(webService.URLS.DOCS_LIST,user.token);
            if(response.status)
                setDocs(response.data);
        }
        useEffect(()=>{
            loadDocs();
        },[]);

    return (
        <div className="query bg-light min-vh-100">
            <section className="page-heading py-4 text-white">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8 text-center">
                            <div className="header-text">
                                <h1 className="display-5 fw-bold">{user.name}, Download Docs!</h1>
                                <p className="lead mt-3">Access and download your important documents below.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="get-info py-4">
                <div className="container">
                    <div className="row g-4">
                        {/* Example Document Card */}
                        {docs.map(d=><div className="col-xl-6 col-md-6 col-lg-4">
                            <div className="card border-0 shadow-sm h-100">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h5 className="card-title fw-semibold">{d.title} ({d.faculty.name})</h5>
                                        <span className="text-muted small">{d.createdAt}</span>
                                    </div>
                                    <div className="mb-3">
                                        <span className="badge bg-info text-dark px-3 py-2 fs-6">{d.subject}</span>
                                    </div>
                                    <div className="d-flex justify-content-end">
                                        <a href={`${SERVER}/${d.filepath}`} target="_blank">
                                            <b className="btn btn-primary btn-sm px-3 shadow-sm">
                                                <i className="bi bi-download me-2"></i>Download
                                            </b>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>)}
                        {/* ...map more documents here... */}
                    </div>
                </div>
            </section>
        </div>
    );
}