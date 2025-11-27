let habits = [];

const habitInput = document.getElementById("habit-input");
const addBtn = document.getElementById("add-btn");
const habitList = document.getElementById("habit-list");
const counterDisplay = document.getElementById("counter");

function updateCounter() {
  const total = habits.length;
  const completed = habits.filter((habit) => habit.completed).length;
  counterDisplay.textContent = `Completed: ${completed} / Total: ${total}`;
}

function renderHabits() {
  habitList.innerHTML = "";
  habits.forEach((habit) => {
    const habitItem = document.createElement("div");
    habitItem.classList.add("habit-item");
    if (habit.completed) {
      habitItem.classList.add("completed");
    }

    const habitName = document.createElement("span");
    habitName.classList.add("habit-name");
    habitName.textContent = habit.name;

    const habitActions = document.createElement("div");
    habitActions.classList.add("habit-actions");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = habit.completed
      ? "Mark Pending"
      : "Mark Completed";
    completeBtn.classList.add("mark-completed-btn");
    completeBtn.onclick = () => markCompleted(habit.id);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => deleteHabit(habit.id);

    habitActions.appendChild(completeBtn);
    habitActions.appendChild(deleteBtn);
    habitItem.appendChild(habitName);
    habitItem.appendChild(habitActions);

    habitList.appendChild(habitItem);
  });
  updateCounter();
}

function addHabit() {
  const name = habitInput.value.trim();

  if (name === "") {
    alert("Habit name cannot be empty!");
    return;
  }

  const newHabit = {
    id: Date.now(),
    name: name,
    completed: false,
  };

  habits.push(newHabit);
  habitInput.value = "";
  renderHabits();
}

function markCompleted(id) {
  const habitIndex = habits.findIndex((h) => h.id === id);

  if (habitIndex !== -1) {
    habits[habitIndex].completed = !habits[habitIndex].completed;
    renderHabits();
  }
}

function deleteHabit(id) {
  habits = habits.filter((h) => h.id !== id);
  renderHabits();
}
addBtn.addEventListener("click", addHabit);
habitInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addHabit();
  }
});
updateCounter();
