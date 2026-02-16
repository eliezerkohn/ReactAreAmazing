import React from "react";

class PeopleList extends React.Component {
    getClassName = age => {
        if(age < 18) return "card text-white bg-primary mb-3";
        if(age < 65) return "card text-white bg-success mb-3";
        return "card text-white bg-secondary mb-3";
    }


    render(){
        return(
            <div className="row mt-5">
                {this.props.people.map((person) => (
                    <div className="col-md-3">
                        <div className={this.getClassName(person.age)}>
                            <div className="card-body">
                                <h5 className="card-title">{person.firstName} {person.lastName}</h5>
                                <p className="card-text">Age: {person.age}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }
}

export default PeopleList;