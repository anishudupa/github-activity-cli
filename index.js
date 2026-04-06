require('dotenv').config()

async function get_data(username) {
  let pushData = {}
  const resp = await fetch(`https://api.github.com/users/${username}/events`, {
    method: 'GET',
    headers: {
      "User-Agent": username,
      "Authorization": process.env.GITHUB_TOKEN,
    }
  })

  const respJson = await resp.json()
  console.log("Actions performed by " + username)
  for(const data of respJson) {
    switch(data.type) {
    case "PushEvent":
      if(!(data.repo.name in pushData)) {
        pushData[data.repo.name] = 1
      } else {
        pushData[data.repo.name] += 1
      }
      break;
    
    case "IssuesEvent":
      console.log(` - ${data.payload.action} issue on ${data.repo.name}`)
      break;
    
    case "PullRequestEvent":
      console.log(` - ${data.payload.action} pull request on ${data.repo.name}`)
      break;

    case "WatchEvent":
      console.log(` - starred a repository named: ${data.repo.name}`)
      break;
    
    case "CreateEvent": 
      if(data.payload.ref_type == "repository") 
          console.log(` - created new repository ${data.repo.name}`)
      else if(data.payload.ref_type == "branch")
          console.log(` - created new branch on ${data.repo.name}`)
      break;

    case "ForkEvent":
        console.log(` - forked a repo ${data.repo.name}`)
        break;
    
    default:
      console.log(`${data.type} on ${data.repo.name}`)
  
  }
}
for(const key in pushData) {
  console.log(` - pushed ${pushData[key]} commits to ${key}`)
}
}

if(!process.argv[2]) {
  console.log("Username is required")
} else {
  get_data(process.argv[2])
  .catch(err => console.log(err))
}

