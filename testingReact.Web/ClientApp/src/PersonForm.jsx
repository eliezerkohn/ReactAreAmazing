import React from "react";

class Personform extends React.Component {
    render(){
        return(
            <div className="row">
                <div className="col-md-3">
                    <input type="text"
                    value={this.props.person.firstName}
                    onChange={this.props.onFirstNameChange}
                    className="form-control"
                    placeholder="First Name"/>
                </div>
                <div className="col-md-3">
                    <input type="text"
                    value={this.props.person.lastName}
                    onChange={this.props.onLastNameChange}
                    className="form-control"
                    placeholder="Last Name"/>
                </div>   
                <div className="col-md-3">
                    <input type="number"
                    value={this.props.person.age}
                    onChange={this.props.onAgeChange}
                    className="form-control"
                    placeholder="Age"/>
                </div>
                <div className="col-md-1">
                    <button className="btn btn-primary px-4" onClick={this.props.onAddClick}>Add</button>
                </div>
                <div className="col-md-1">
                    <button className="btn btn-secondary px-4" onClick={this.props.onClearClick}>Clear</button>
                </div>
            </div>
        )
    }
}

export default Personform;