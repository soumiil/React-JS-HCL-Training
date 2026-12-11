// const element1 = <h1 id="title">Hello, HCL Coders</h1>

// React.createElement('h1', null, 'Hello, HCL Coder')
// React.createElement('h2', null, 'How are you?')

// const element3 = (<div>
//     <h1>Hello</h1>
//     <h2>Soumil!</h2>
// </div>)

const element = <h1>Hello World, {{name: 'Soumil', age: 22}}</h1>

function Header({name}) {
    return (
        <h1>Hello {name}, Welcome to IPL Website.</h1>
    )
}

function Main(user) {
    return (
        <>
            <h1>{user.name} how are you?</h1>
            <h3>{user.age >= 18 ? "You can visit the site" : "Not applicable for you."}</h3>
            <div>{user.city} is beautiful</div>
            <h2>This is information about IPL Matches.</h2>
        </>
    )
}

function Footer() {
    return (
        <h1>Thanks for visiting our site!</h1>
    )
}

function App({name}) {
    return (
        <>
            <Header name='Soumil'/>
            <Main user={{
                name: 'Raj',
                age: 27,
                city: 'Jaipur'
            }}/>
            <Footer />
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<App />);
// root.render(<Header />);
// root.render(<App name='Soumil' />);
// root.render(element);