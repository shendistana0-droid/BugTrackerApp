function addBug() {

    let title =
        document.getElementById("title").value;

    let priority =
        document.getElementById("priority").value;

    let list =
        document.getElementById("bugList");

    let item =
        document.createElement("li");

    item.innerHTML =
        title + " - " + priority;

    list.appendChild(item);

    document.getElementById("title").value = "";
}