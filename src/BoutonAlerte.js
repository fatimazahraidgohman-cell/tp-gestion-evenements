import React, { Component } from 'react';

class BoutonAlerte extends Component {
    constructor(props) {
        super(props);
        this.handleClick = this.handleClick.bind(this);
    }

    handleClick() {
        console.log("Bouton cliqué!");
        alert("Merci pour votre intérêt !");
    }

    render() {
        return (
            <button className="event-button" onClick={this.handleClick}>
                Participer
            </button>
        );
    }
}

export default BoutonAlerte;