const $listMessages = document.querySelector(".mensajes")
const $message = document.getElementById("message")
const $formMessage = document.getElementById("formMessage")

const messages = [
  {
    id: 1,
    text: "Amigo, como andas",
    hour: "14:12",
    me: false
  },
  {
    id: 2,
    text: "Leito, todo tranca!",
    hour: "14:13",
    me: true
  },
  {
    id: 3,
    text: "¿hoy a las 8 partido?",
    hour: "14:14",
    me: false
  },
]

const renderMessages = (list) => {
  $listMessages.innerHTML = ""

  list.forEach((message) => {
    $listMessages.innerHTML += `
    <div class="message ${message.me ? 'me' : ""}">
      <p class="content">${message.text}</p>
      <p class="time">${message.hour}</p>
    </div>
  `
  })
}

const sendMessage = (event) => {
  const now = new Date()
  if (event.key === "Enter") {
    const newMessage = {
      text: $message.value,
      me: true,
      hour: now.getHours() + ":" + now.getMinutes()
    }
    console.log(newMessage)
  }
}

$message.addEventListener("keydown", (e) => {
  sendMessage(e)
})

renderMessages(messages)