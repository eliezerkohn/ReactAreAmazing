import React from 'react';
import Personform from './PersonForm.jsx';
import PeopleList from './PeopleList.jsx'; 

class PeopleLister extends React.Component {


    state = {
        person:{
            firstName: "",
            lastName: "",
            age: ""
        },
        people: []
    }

    onAddClick = () => {
        this.setState({
            people: [...this.state.people, this.state.person],
            person: {
                firstName: "",
                lastName: "",
                age:""
            }
        })
    }

    onClearClick = () => {
        this.setState({
            people: []
        })
    }

    onFirstNameChange = (e) => {
        this.setState({
            person: {
                ...this.state.person,
                firstName: e.target.value
            }
        });
    }

    onLastNameChange = (e) => {
        this.setState({
            person: { 
                ...this.state.person,
                lastName: e.target.value
            }
        });
    }

    onAgeChange = (e) => {
        const { value } = e.target;
        this.setState({
            person: {
                ...this.state.person,
                age: e.target.value
            }
        });
    }

    render(){
        return(
            <div className="container mt-5">
                <Personform 
                    person={this.state.person}
                    onAddClick={this.onAddClick}
                    onFirstNameChange={this.onFirstNameChange}
                    onLastNameChange={this.onLastNameChange}
                    onAgeChange={this.onAgeChange}
                    onClearClick={this.onClearClick}
                />
                <PeopleList people={this.state.people} />
            </div>
        );
    }
}

export default PeopleLister;