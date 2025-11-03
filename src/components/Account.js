import {Link, Outlet} from "react-router-dom";
import React from "react";

const Account = () => {
    return (
        <div style={{ marginLeft: '30%', marginRight: '30%' }}>
            <form>
                <div className="form-group">
                    <label htmlFor="firstName">First name:</label>
                    <input className="form-control" id="firstName" name="firstName" type="text"/>
                </div>
                <div className="form-group">
                    <label htmlFor="lastName">Last name:</label>
                    <input className="form-control" id="lastName" name="lastName" type="text"/>
                </div>
                <hr/>
                <div className="form-group">
                    <label htmlFor="address1">Address Line 1:</label>
                    <input className="form-control" id="address1" name="address1" type="text"/>
                </div>
                <div className="form-group">
                    <label htmlFor="address2">Address Line 2:</label>
                    <input className="form-control" id="address2" name="address2" type="text"/>
                </div>
                <div className="form-group">
                    <label htmlFor="city">City:</label>
                    <input className="form-control" id="city" name="city" type="text"/>
                </div>
                <br />
                <div className="form-check">
                    <label htmlFor="state">State:</label>
                    <select id="state" name="state">
                        <option value="">Pick a State</option>
                        <option value="AL">Alabama</option>
                        <option value="AK">Alaska</option>
                        <option value="AZ">Arizona</option>
                        <option value="AR">Arkansas</option>
                        <option value="CA">California</option>
                        <option value="CO">Colorado</option>
                        <option value="CT">Connecticut</option>
                        <option value="DE">Delaware</option>
                        <option value="FL">Florida</option>
                        <option value="GA">Georgia</option>
                        <option value="HI">Hawaii</option>
                        <option value="ID">Idaho</option>
                        <option value="IL">Illinois</option>
                        <option value="IN">Indiana</option>
                        <option value="IA">Iowa</option>
                        <option value="KS">Kansas</option>
                        <option value="KY">Kentucky</option>
                        <option value="LA">Louisiana</option>
                        <option value="ME">Maine</option>
                        <option value="MD">Maryland</option>
                        <option value="MA">Massachusetts</option>
                        <option value="MI">Michigan</option>
                        <option value="MN">Minnesota</option>
                        <option value="MS">Mississippi</option>
                        <option value="MO">Missouri</option>
                        <option value="MT">Montana</option>
                        <option value="NE">Nebraska</option>
                        <option value="NV">Nevada</option>
                        <option value="NH">New Hampshire</option>
                        <option value="NJ">New Jersey</option>
                        <option value="NM">New Mexico</option>
                        <option value="NY">New York</option>
                        <option value="NC">North Carolina</option>
                        <option value="ND">North Dakota</option>
                        <option value="OH">Ohio</option>
                        <option value="OK">Oklahoma</option>
                        <option value="OR">Oregon</option>
                        <option value="PA">Pennsylvania</option>
                        <option value="RI">Rhode Island</option>
                        <option value="SC">South Carolina</option>
                        <option value="SD">South Dakota</option>
                        <option value="TN">Tennessee</option>
                        <option value="TX">Texas</option>
                        <option value="UT">Utah</option>
                        <option value="VT">Vermont</option>
                        <option value="VA">Virginia</option>
                        <option value="WA">Washington</option>
                        <option value="WV">West Virginia</option>
                        <option value="WI">Wisconsin</option>
                        <option value="WY">Wyoming</option>
                    </select>
                </div>
                <br />
                <div className="form-group">
                    <label htmlFor="zipcode">ZipCode:</label>
                    <input className="form-control" id="zipcode" name="zipcode" type="text"/>
                </div>
                <hr/>
                <div className="form-group">
                    <label htmlFor="phoneNumber">Phone Number:</label>
                    <input className="form-control" id="phoneNumber" name="phoneNumber" type="text"/>
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input className="form-control" id="email" name="email" type="email"/>
                </div>
                <hr/>
                <input className="btn btn-primary" type="submit" value="Submit Data"/>
                <input className="btn btn-secondary" type="reset" value="Reset Data"/>
            </form>
            <div className="container"> 
                <footer className="py-3 my-4"> 
                    <ul className="nav justify-content-center border-bottom pb-3 mb-3"> 
                        <li className="nav-item">
                            <Link to="https://imgur.com/L9HgZTE" target="_blank" className="nav-link px-2 text-white">Fitness Progressions</Link>
                        </li> 
                        <li className="nav-item">
                            <Link to="/" target="_blank" className="nav-link px-2 text-white">About</Link>
                        </li> 
                    </ul> 
                    <Link to="mailto:tylermcfarland10@gmail.com" target="_blank"><p className="text-center text-white">tylermcfarland10@gmail.com</p></Link>
                </footer> 
            </div>
        </div>
    );
}
export default Account;