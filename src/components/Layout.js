import {Link, Outlet} from "react-router-dom";

const Layout = (props) => {
    const { loggedIn } = props;
    return (
        <>
        <header style={{ backgrounColor: '#2e2e2eff' }} className="p-3">
            <div className="container"> 
                <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start"> 
                    <Link to="/" className="d-flex align-items-center mb-2 mb-lg-0 text-white text-decoration-none"> 
                    <svg className="bi me-2" width="40" height="32" role="img" aria-label="Bootstrap">
                        <use href="#bootstrap"/>
                    </svg> 
                    </Link> 
                    <ul className="nav col-12 col-lg-auto me-lg-auto mb-2 justify-content-center mb-md-0"> 
                        <img src="/Logo pullup.png" width="45"/>
                        <li>
                            <Link to="/" className="nav-link px-2 text-white">Home</Link>
                        </li> 
                        {loggedIn && (
                        <li>
                            <Link to="/account" className="nav-link px-2 text-white">Account</Link>
                        </li> 
                        )}
                        <li>
                            <Link to="/about" className="nav-link px-2 text-white">About</Link>
                        </li> 
                    </ul>  
                    <div className="text-end"> 
                        {loggedIn && (
                        <Link to="/logout" type="button" className="btn btn-outline-light me-2">Logout</Link> 
                        )}
                        {!loggedIn && (
                        <Link to="/login" className="btn btn-outline-light">Login</Link>
                        )}
                        <Link to="/signup" type="button" className="btn btn-warning">Sign-up</Link> 
                    </div> 
                </div> 
            </div> 
        </header>
            <Outlet/>
        </>
    );
};

export default Layout;
