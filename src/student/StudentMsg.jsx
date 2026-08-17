import { useSelector } from "react-redux"
import './Queries.css';

export default function StudentMsg() 
{
    const user = useSelector(store => store.userinfo.value)
    return (
        <div className="query bg-light min-vh-100">
            <section className="page-heading py-5 text-white">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8 text-center">
                            <div className="header-text">
                                <h1 className="display-5 fw-bold">{user.name}, View Messages !</h1>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="get-info py-5">
                <div className="container">                    
                    <div className="row g-4">
                        {/* Example Query Card */}
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="card border-0 shadow-sm h-100">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h5 className="card-title mb-0">Title</h5>
                                        <span className="text-muted small">Date</span>
                                    </div>
                                    <div className="mb-2">
                                        <span className="badge bg-info text-dark px-3 py-2 fs-6">Faculty</span>
                                    </div>
                                    <p className="card-text text-secondary fs-6">Message</p>
                                </div>
                            </div>
                        </div>
                        {/* ...map more queries here... */}
                    </div>
                </div>
            </section>
        </div>
    );
}