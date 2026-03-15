async function FetchUsers() {
    try {
        const Response = await (fetch("https://fakestoreapi.com/users"));
        if (!Response.ok) {
            throw new Error("Api Error");

        } const Users = await Response.json();
        console.log(Users);
        DisplayUsers(Users);
    } catch (err) {
        console.error(err);
    }
}

function DisplayUsers(UserData) {

    const UserContainer = document.getElementById("UserContainer");
    UserData.forEach(User => {

        const DivRow = document.createElement("div");
        DivRow.className = 'row';

        const DivCol = document.createElement("div");
        DivCol.className = 'col-md-3 col-sm-6';
        const Div = document.createElement("div");
        Div.className = 'card m-1 p-2';
        Div.innerHTML = `
        
<h3>Name: ${User.username}</h3>
<span>Email: ${User.email}<span>
<p>Phone: ${User.phone}<p>
`
        UserContainer.appendChild(DivRow);
        DivRow.appendChild(DivCol);
        DivCol.appendChild(Div);
    });
}