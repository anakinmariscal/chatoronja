document.addEventListener('DOMContentLoaded', function () {
	var form = document.getElementById('message-form');
	var chatbox = document.getElementById('chatbox');
	var usermsg = document.getElementById('usermsg');

	if (form && chatbox && usermsg) {
		form.addEventListener('submit', function (e) {
			e.preventDefault();

			var message = usermsg.value.trim();

			if (message !== '') {
				var messageElement = document.createElement('div');
				messageElement.className = 'message';
				messageElement.innerHTML = '<span class="sender">@Usuario</span> <span class="text">' + message + '</span>';
				chatbox.appendChild(messageElement);
				chatbox.scrollTop = chatbox.scrollHeight;
				usermsg.value = '';
				usermsg.focus();
			}
		});
	}
});