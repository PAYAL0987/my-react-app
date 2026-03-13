function customRender(rectElements, container){
    /*
    const domElement = document.createElement(reactElement.type)
    domElement.linnerHTML = reactElement.children
    domElement.setAttribute('href', reactElement.props.href)
    domElement.setAttribute('href', reactElemts.props.target)

    container.appendChild(domElement)
    */



    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
    for(const prop in reactElement.props) {
        if(prop === children) container;
        domElement.setAttribute(prop, reactElement.props[prop])
    }
    
    container.appendChild(domElement)
}
const reactElement  = {
     type: 'a',
     props: {
        href: 'https://google.com',
        target: '_blank'
     },
     children: 'Click me to visit google'
}


const mainContainer = document.querySelector('#root')

const mainRender(reactElement, mainContainer)