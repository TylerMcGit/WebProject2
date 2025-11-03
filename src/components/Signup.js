

const Signup = () => {
    return (
        <div style={{ marginLeft: '30%', marginRight: '30%' }}>
        <form>
        <div className="form-group">
            <label for="firstName">Username:</label>
            <input className="form-control" id="firstName" name="firstName" type="text"/>
        </div>
        <hr/>
        <div className="form-group">
            <label for="password">Password:</label>
            <input className="form-control" id="password" name="password" type="password"/>
        </div>
        <div className="form-group">
            <label for="repeat password">Repeat password:</label>
            <input className="form-control" id="password" name="password" type="password"/>
        </div>
        <hr/>
        
        <input className="btn btn-primary" type="submit" value="Submit Data"/>
        <input className="btn btn-secondary" type="reset" value="Reset Data"/>
        </form>
        </div>
    );
}
export default Signup;