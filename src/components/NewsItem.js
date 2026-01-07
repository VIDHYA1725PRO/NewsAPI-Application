import React from 'react'

const NewsItem = ({title, description,image,url}) => {
  return (
    <div onClick={() => window.open(url, "_blank")} style={{
        border: '2px solid ',
        padding: '10px',
        cursor: 'pointer'
    }}>
        <img src={image || 'https://i.pinimg.com/736x/92/8a/7d/928a7d211d7adf6f856165e5c675d967.jpg'}
        alt='News'
        style={{width: '100%', height: '180px', objectFit: 'cover'}}
        />
        <h4>{title}</h4>
        
        <p>{description || 'No description for this news'}</p>
    </div>
  )
}

export default NewsItem