---
title: NGINX
order: 5
legacy: /dev/other/5_nginx
sourceHash: d12e79805578184a80ddf2da327b98b6c6e2d452820a190d4d9bd13c6c08613e
---

## Install

```bash
sudo apt update
sudo apt upgrade
 ```

```bash
sudo apt install nginx
```

```bash
sudo systemctl start nginx
sudo systemctl enable nginx
```

```bash
sudo systemctl status nginx
```

## Profile

Commonly in`/etc/nginx/nginx.conf`

The text is roughly as follows:

```conf
user www-data;
worker_processes auto;
pid /run/nginx.pid;
include /etc/nginx/modules-enabled/*.conf;

events {
	worker_connections 768;
}

http {
	sendfile on;
	tcp_nopush on;
	tcp_nodelay on;
	keepalive_timeout 65;
	types_hash_max_size 2048;

	include /etc/nginx/mime.types;
	default_type application/octet-stream;

	ssl_protocols TLSv1 TLSv1.1 TLSv1.2; # Dropping SSLv3, ref: POODLE
	ssl_prefer_server_ciphers on;

	access_log /var/log/nginx/access.log;
	error_log /var/log/nginx/error.log;

	gzip on;

	include /etc/nginx/conf.d/*.conf;
	include /etc/nginx/sites-enabled/*;
    
  server {
		# 这里是你需要添加的
  }
}
```

## Add static page

**(The code below shows only the sserver part)**

```conf
server{
	listen 80;	# 端口号，一般为80
	server_name example.com;	# 网站名字
	
	ssl on;	# 启动ssl证书（如果有）
  ssl_certificate /path/to/example.com.pem;	# ssl证书位置
  ssl_certificate_key /path/to/example.com.key;	# ssl key的位置
  
  # 访问根目录=>
  location /{
    root /path/to/folder;	# 静态页面的目录
  	index index.html;	# 主页文件名
  }
}
```

If you want all paths to be directed at index.html (e.g. using vue-router), then:

```conf
server{
	listen 80;	# 端口号，一般为80
	server_name example.com;	# 网站名字
	
	ssl on;	# 启动ssl证书（如果有）
  ssl_certificate /path/to/example.com.pem;	# ssl证书位置
  ssl_certificate_key /path/to/example.com.key;	# ssl key的位置
	
  # 访问所有目录=>
  location /{
    root /path/to/folder;	# 静态页面的目录
  	try_files $uri /index.html; # 主页文件名
  }
}
```

## Reverse Agent

Map one port to another port

Here's an example of the 8080 port map to 80/api

```conf
server{
	listen 80;	# 端口号，一般为80
	server_name example.com;	# 网站名字

	ssl on;	# 启动ssl证书（如果有）
	ssl_certificate /path/to/example.com.pem;	# ssl证书位置
	ssl_certificate_key /path/to/example.com.key;	# ssl key的位置

	# 反向代理，当访问到/api时=>
	# 注意反向代理的时候不会去处/api路径
  location /api{
  	proxy_pass http://127.0.0.1:3000/api;
  }

	# 访问根目录=>
	location /{
		root /path/to/folder;	# 静态页面的目录
		index index.html;	# 主页文件名
  }
}

```

> [!warning]
> If the reverse agent is SpringBoot, put the directory and`nginx`Configure Match:

Yes.`application.properties`Add to the file:

```bash
server.servlet.context-path=/api
```

## Restart nginx

```bash
sudo systemctl restart nginx
```
