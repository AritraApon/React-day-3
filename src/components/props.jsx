

export default function Person(props) {
    const personStyle = {
        border: '2px solid red',
        margin: '20px'

    }
    return (
        <div style={personStyle}>
            <h1>Props </h1>
            <p>Name:{props.name} </p>
            <p>Age: {props.age}</p>


            <Greeting name='Aritro'></Greeting>
            <Greeting ></Greeting>

            <Status isOnline={true}></Status>

            <TodoList todos={["Learn React", "Practice Props", "Build Portfolio"]} />

            <Button label='click me' onClick={() => alert('Click Me')}></Button>

            <UserCard user={{ name: "Aritro", age: 21, location: "Bangladesh" }} />
            <UserList
                users={[
                    { name: "Aritro", age: 21, location: "Bangladesh" },
                    { name: "Srity", age: 22, location: "USA" },
                    { name: "Ravi", age: 20, location: "Bangladesh" }
                ]}
            />




            <ProductCard name='laptop' price='20000tk' stock='yes'> </ProductCard>

            <Card>
                <h2>Hii React  </h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quibusdam dicta aspernatur qui earum rem ipsam reprehenderit quia itaque, ducimus placeat laudantium et minus? Recusandae suscipit animi sunt numquam?</p>
            </Card>
            <Card>
                <h2>Hii Programming Hero  </h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quibusdam dicta aspernatur qui earum rem ipsam reprehenderit quia itaque, ducimus placeat laudantium et minus? Recusandae suscipit animi sunt numquam?</p>
            </Card>

            <Product name='camera' price={39000} stock='yes'  />
            <Product name='phone' price={6666}   />

        </div >
    )




}


// problem solution props . Practice Problem give me Ai & i try to solve this problem .

//1
function Greeting({ name = "Guest" }) {
    return (
        <div className="card">
            <h2>Hello ,{name} !</h2>
        </div>
    )
}
//2
function Status({ isOnline }) {
    return (
        <div className="card">
            <h1>{isOnline === true ? "User is online" : "user in offline"}</h1>
        </div>
    )
}
//3
function TodoList({ todos }) {
    return (
        <div>
            <ul> {todos.map(todo => <li key={todo}>{todo}</li>)}  </ul>
        </div>
    )
}
//4
function Button({ label, onClick }) {


    return (
        <div className="card">
            <button onClick={onClick}> {label} </button>
        </div>
    )
}
//5
function UserCard({ user }) {
    const { name, age, location } = user;
    return (
        <div className="card">
            <p>Name: {name} | Age: {age} | Location: {location}

            </p>
        </div>
    )
}
//6
function UserList({ users }) {
    return (
        <div>
            {users.map((user, index) => (
                <UserCard key={index} user={user} />
            ))}
        </div>
    );
}

//7 props drilling
function ProductCard({ name, price, stock }) {
    return (
        <div className="card2">
            <h1>Props Drilling</h1>
            <Details name={name} price={price} stock={stock} />
        </div>
    );
}

function Details({ name, price, stock }) {
    return (
        <div>
            <p>Name: {name}</p>
            <p>Price: {price}</p>
            <StockInfo stock={stock} />
        </div>
    );
}

function StockInfo({ stock = "Out of Stock" }) {
    return (
        <div>
            <p>Stock: {stock}</p>
        </div>
    );
}

//8 Card with Children
function Card({ children }) {
    const cardStyle = {
        border: '2px ,solid , green',
        margin: '20px',
        padding: '30px'
    }
    return (
        <div style={cardStyle}>
            {children}
        </div>
    )
}

//9 PropsType:
function Product({ name, price, stock }) {
    return (
        <div className="card">
            <p>Name: {name}</p>
            <p>Price: {price}</p>
            <p>Stock: {stock} </p>
        </div>
    )
}

// Product.propTypes = {
//     name: PropTypes.string.isRequired ,
//     price: PropTypes.number.isRequired,
//     stock: PropTypes.string,

// }

Product.defaultProps = {
    stock: "out of stock"
}



