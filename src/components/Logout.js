function Logout(props) {
    const { handleLogout } = props;

    const logout = async (event) => {
        event.preventDefault();
        handleLogout(false);
    }

    return (
        <button onClick={logout}>LogOut</button>
    )
}
export default Logout;