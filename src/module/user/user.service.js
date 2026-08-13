import fs from 'fs';
let data = JSON.parse(fs.readFileSync("./src/module/user/data.json", "utf-8"));

export const addUser = (body) => {
    let { name, email, age } = body;
    let id = data[data.length - 1].id + 1;
    let user = data.find(u => u.email === email)
    if (user) {
        return { message: "Email already exists", data: user };

    } else {
        data.push({ name, email, age, id });
        fs.writeFileSync(
            "./src/module/user/data.json",
            JSON.stringify(data)
        );
        return { message: "User Added", data: user };
    }

}

export const editUser = (params, body) => {
    let id = Number(params.id);
    let user = data.find(u => u.id === id);
    if (user) {
        let { name, email, age } = body;
        name ? user.name = name : null;
        email ? user.email = email : null;
        age ? user.age = age : null;
        fs.writeFileSync(
            "./src/module/user/data.json",
            JSON.stringify(data)
        );

        return { message: "User Editted", data: user };;
    } else {
        return { message: "User Not found" };
    }
}

export const delUser = (params) => {
    let id = Number(params.id);
    let userIndex = data.findIndex(u => u.id === id);
    if (userIndex >= 0) {
        data.splice(userIndex, 1);
        fs.writeFileSync(
            "./src/module/user/data.json",
            JSON.stringify(data)
        );
        return { message: "User Deleted" };
    } else {
        return { message: "User Not Found" };
    }
}


export const getUserByName = (query) => {
    let thisUser = data.find(u => u.name.toLowerCase().trim() === query.name.toLowerCase().trim());
    if (thisUser)
        return { message: "User Found", data: thisUser };
    else
        return { message: " User Not Found" };

}

export const allUser = () => {
    return { "message": "Done", data: data }
}

export const usersByMinAge = (query) => {
    let minAge = Number(query.minAge);
    let users = data.filter((u => u.age >= minAge))
    if (users.length > 0)
        return { message: "Users Found", data: users };
    else
        return { message: "No User Found" };
}

export const getUserById = (params) => {
    let id = Number(params.id);
    let user = data.find(u => u.id === id);
    if (user) {
        return { message: "User Found", data: user };
    } else {
        return { message: "User Not Found" };
    }
}