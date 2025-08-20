/**
 * Color 1 : #607EAA
 * Color 2 : #AC7088
 * Color 3 : #EED180
 * Color 4 : #F37878
 * Color 5 : #90C8AC
 * Color 6 : #D8CCA3
 * Color 7 : #82A284
 */

let todoList = [
  {
    id: 1,
    date: "2022-08-10",
    time: "11:30",
    todo: "Belanja Mingguan",
    color: "#90C8AC",
  },
  {
    id: 2,
    date: "2022-08-10",
    time: "10:30",
    todo: "Memasak makanan",
    color: "#F37878",
  },
  {
    id: 3,
    date: "2022-08-20",
    time: "17:30",
    todo: "Belajar Coding",
    color: "#EED180",
  },
  {
    id: 4,
    date: "2022-08-13",
    time: "14:30",
    todo: "Bersih-bersih rumah",
    color: "#82A284",
  },
  {
    id: 5,
    date: "2022-08-16",
    time: "19:30",
    todo: "Mencuci Baju",
    color: "#607EAA",
  },
];

const todoContainer = document.getElementById("list-todo");
todoContainer.innerHTML = "";
todoList.forEach((element) => {
  todoContainer.innerHTML += `
            <div id="card_item" style="${element.color}">
                <div>
                    <h3 id="todo">${element.todo}</h3>
                    <p id="time">${element.time}</p>
                </div>
                <div>
                    <span id="date">${element.date}</span>
                    <button style="background-color: ${element.color} ;" type="button" onClick="hapusTodo(${element.id})">Hapus</button>
                </div>
            </div>
        `;
});

let Id = 5;
const tambahTodo = () => {
  let Date = document.getElementById("inputDate").value;
  let Time = document.getElementById("inputTime").value;
  let Todo = document.getElementById("inputTodo").value;
  let selectorColor = document.querySelector(
    'input[name="colorOption"]:checked'
  ).value;
  let Color = "";
  switch (selectorColor) {
    case "color1":
      Color = "#607EAA";
      break;
    case "color2":
      Color = "#AC7088";
      break;
    case "color3":
      Color = "#EED180";
      break;
    case "color4":
      Color = "#F37878";
      break;
    case "color5":
      Color = "#90C8AC";
      break;
    case "color6":
      Color = "#D8CCA3";
      break;
    case "color7":
      Color = "#82A284";
      break;
  }

  if(Date === "" || Time === "" || Todo === "" || selectorColor === null) {
    alert("semua data harus terisi!!")
    return
  }

  todoList.push({
    id: Id++,
    date: Date,
    time: Time,
    todo: Todo,
    color: Color,
  });
  tampilTodo(todoList);
  reset();
};

const tampilTodo = (data) => {
  todoContainer.innerHTML = "";
  data.forEach((element) => {
    todoContainer.innerHTML += `
            <div id="card_item" style="background-color: ${element.color};">
                <div>
                    <h3 id="todo">${element.todo}</h3>
                    <p id="time">${element.time}</p>
                </div>
                <div class="card-list">
                    <span id="date">${element.date}</span>
                    <button style="background-color: ${element.color};" type="button" onClick="hapusTodo(${element.id})">Hapus</button>
                </div>
            </div>
        `;
  });
};

const hapusTodo = (id) => {
  todoList.forEach((element, index) => {
    if (element.id === id) {
      todoList.splice(index, 1);
    }
  });
  tampilTodo(todoList);
};

const sortAscending = () => {
  todoList.sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);

    return dateB - dateA;
  });
  tampilTodo(todoList);
};

const sortDescending = () => {
  todoList.sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);

    return dateA - dateB;
  });
  tampilTodo(todoList);
};

const Search = () => {
  let text = document.getElementById("search").value.toLowerCase();
  const result = todoList.filter(
    (element) => element.todo.toLowerCase().indexOf(text) !== -1
  );
  tampilTodo(result);
};

const reset = () => {
    let Date = document.getElementById("inputDate").value = "";
  let Time = document.getElementById("inputTime").value = "";
  let Todo = document.getElementById("inputTodo").value = "";
  document.getElementById("option1").checked = true;
}

tampilTodo(todoList);
