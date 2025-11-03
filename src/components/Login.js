import { useState } from "react";

const Login = (props) => {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const { handleLogin } = props

    const handleSubmit = async (event) => {
        event.preventDefault();
        handleLogin(true);
    }

    return (
        <>
        <div style={{ marginLeft: '30%', marginRight: '30%' }}>
            <form onSubmit={handleSubmit}>
            <div className="form-group">
            <label for="firstName">Username:</label>
            <input className="form-control" id="firstName" name="firstName" type="text" value={userName} onchange={(e) => setUserName(e.target.value)} />
        </div>
        <hr/>
        <div className="form-group">
            <label for="password">Password:</label>
            <input className="form-control" id="password" name="password" type="password" value={password} onchange={(e) => setPassword(e.target.value)}/>
        </div>
        <hr/>
        <input className="btn btn-primary" type="submit" value="Submit Data"/>
        <input className="btn btn-secondary" type="reset" value="Reset Data"/>
        </form>
        </div>
        </>
    );
}
export default Login;