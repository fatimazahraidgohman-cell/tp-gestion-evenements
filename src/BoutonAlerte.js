import React, { Component } from 'react';
class BoutonAlerte extends Component{
    constructor(props) {
        super(props);
        this.handleClick = this.handleClick.bind(this);
    }
    handleClick() {
        console.log("Bouton cliqué!")
    }
    
    render(){
        return(
        <button onClick={this.handleClick}>Affichez dans la console</button>
        );
    }
}
export default BoutonAlerte;