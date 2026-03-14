# Kiến thức tổng hợp

## 1. Playwright

### 1.1 Ưu điểm của Playwright ###

- `Cross browser` - Chrome, Egde Firefox, Safari
- `Cross platform` - Windows, Linux, Macos
- `Tính năng "xịn xò"` - auto waiting, auto-retry assertion giúp giảmm flaky tests (lúc pass, fail)
- `Report đầy đủ thông tin`
- `Code gen` - Thao tác trên giao diện Web để sinh ra code

### 1.2 Tại sao học Playwright TypeScript ? ###

- `Dễ cài đặt` 
- `Cú pháp đơn giản, dễ học`
- `Framework trending`

## 2. Các công cụ đã cài trước buổi học

### 2.1 NVM - Node Version Manger

- NVM quản lý các phiên bản NodeJs
- NodeJs = Công cụ để chạy code

**2 options:**

- Cài trực tiếp NodeJS vào máy
- Cài thông qua NVM

**Chọn thông qua NVM vì:**

- Dễ chuyển đổi nhiều phiên bản NodeJS (các dự án khác nhau có thể làm ở phiên bản NodeJS khác nhau)

### 2.2 Git & GitHub

- `Git`: Quản lý source code
- `GitHub`: Chia sẻ code, làm việc nhóm

**Config chung**

```powershell
- Config username
	git config --global user.name "<name>"
- Config email
	git config --global user.email "<email>"
- Config branch default '(config nhánh mặc định)'
	git config --global init.defaultBranch main
```

**Config riêng**
```bash
- Config username
	git config user.name "<name>"
- Config email
	git config user.email "<email>"
```

### 2.3 Cài đặt Visual Studio Code

- VSCode = IDE = Integrated development environment
- Cài đặt extension `Playwright extension`
- Đổi terminal mặc định từ *"Window Powershell"* sang *`"Git Bash"`*

### 2.4 Kết nối với GitHub
> Tạo SSH key và thêm SSH key vào GitHub


![GitHub connection SSH keys](images/GitHub_connection_SSH_Keys.png)


- SSH key:
    - Cặp 2 khóa
        - id_rsa và id_rsa.pub
        - id_rsa: cần giữ bí mật
        - id_rsa.pub: có thể gửi cho người khác
    - Giúp **xác thực** đăng nhập trở nên **dễ dàng hơn**
    - Lưu ở ~/.ssh
    - "~" đại diện cho thư mục **"home"**

>**Tạo SSH Keys**

```bash
ssh-keygen -t rsa -b 4096 -C "email"
```

**Note:**
- Vị trí lưu mặc định không cần thay đổi.
- Mật khẩu của Key bỏ trống luôn.
- Nếu đã có Key rồi thì không cần gen lại.

>**Lấy nội dung ssh key**

```bash
cat ~/.ssh/id_rsa.pub
```

>**Vào GitHub web > profile settings > ssh > new > thêm ssh key**

![Adding SSH key in GitHub profile settings](images/add_new_ssh_key_GitHub.png)

### 2.5 Cài đặt Playwright
> 1. Mở thư mục code chạy bằng VSCode
> 2. Mở terminal và chạy lệnh "`npm init playwright@latest`"

![Playwright setup](images/Playwright_setup.png)

