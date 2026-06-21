import React from 'react';


const Footer = () => {
    let footStyle = {
        position: "relative",
        top: "50vh",
        width: "100%"
    }

    return (
        <footer className="bg-dark text-light py-3" style={footStyle}>
            <p className="text-center mb-0">
                Copyright &copy; MyTodoList.com
            </p>
        </footer>
    )
}

export default Footer
