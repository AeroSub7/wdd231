const formInfo = new URLSearchParams(window.location.search);


// console.log(formInfo.get);

// console.log(formInfo.get('first'));

document.querySelector('#application-form').innerHTML = `<h2>Application Accepted</h2><p>Applicant: ${formInfo.get('first')} ${formInfo.get('last')} ${formInfo.get('title')}</p><p>Email: ${formInfo.get('email')}</p><p>Phone-Number: ${formInfo.get('phone')}</p><p>Business: ${formInfo.get('organization')}</p><p>On ${formInfo.get('timestamp')}</p>`;