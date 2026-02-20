const $search = document.getElementById("search")
const $listChat = document.querySelector(".chats ul")

const chatsData = [
  {
    name: "Messi", 
    lastMessage: "¿hoy a las 8 partido?",
    avatar: "https://placehold.co/100x100"
  },
  {
    name: "El momo",
    lastMessage: "Que onda pa, te prendes un stream!",
    avatar: "https://placehold.co/100x100"
  },
  {
    name: "Eden",
    lastMessage: "Tu factura esta lista",
    avatar: "https://placehold.co/100x100"
  }
]

const renderChats = (list) => {
  $listChat.innerHTML = ""

  if (list.length === 0) {
    $listChat.innerHTML = "<li class='empty'>No hay chats para mostrar</li>"
  }

  list.forEach((chat) => {
    $listChat.innerHTML += `
    <li class="user-chat">
      <img src="${chat.avatar}" alt="foto de perfil de messi">
      <div>
        <h3>${chat.name}</h3>
        <p>${chat.lastMessage}</p>
      </div>
    </li>
    `
  })
}

const searchChats = () => {
  const nameSearch = $search.value.toLowerCase()
  const filteredChats = chatsData.filter((chat) => chat.name.toLowerCase().includes(nameSearch))
  renderChats(filteredChats)
}

$search.addEventListener("input", searchChats)
renderChats(chatsData)
