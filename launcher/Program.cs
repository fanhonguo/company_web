using Microsoft.Win32;
using System.Diagnostics;
using System.Drawing;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Net.Http;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Windows.Forms;

namespace CompanyWebLauncher;

internal static class Program
{
    [STAThread]
    private static void Main(string[] args)
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new LauncherForm(args));
    }
}

internal sealed class LauncherSettings
{
    public bool StartWithWindows { get; set; }
    public bool StartWebsiteWithLauncher { get; set; }
    public bool ScheduleEnabled { get; set; }
    public string StartTime { get; set; } = "08:00";
    public string StopTime { get; set; } = "18:00";
    public bool OpenBrowserOnStart { get; set; }
    public string ListenAddress { get; set; } = "127.0.0.1";
}

internal sealed class UpdateManifest
{
    public string Version { get; set; } = "";
    public string PackageUrl { get; set; } = "";
    public string ChecksumUrl { get; set; } = "";
    public string ReleaseNotes { get; set; } = "";
}

internal sealed class LauncherForm : Form
{
    private const int WebsitePort = 5000;
    private const string AppTitle = "昊奕佳业务系统控制台";
    private const string FallbackVersion = "1.0.0";
    private const string RemoteManifestUrl = "https://raw.githubusercontent.com/fanhonguo/company_web/main/version.json";
    private const string DefaultPackageUrl = "https://github.com/fanhonguo/company_web/raw/refs/heads/main/company-web-windows.zip?download=1";
    private const string DefaultChecksumUrl = "https://raw.githubusercontent.com/fanhonguo/company_web/main/company-web-windows.zip.sha256";
    private const string RunRegistryPath = @"Software\Microsoft\Windows\CurrentVersion\Run";
    private const string RunRegistryName = "CompanyWebLauncher";
    private const string StartTaskName = "CompanyWebLauncher - Start Website";
    private const string StopTaskName = "CompanyWebLauncher - Stop Website";

    private readonly string[] _args;
    private readonly string _settingsDirectory = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "CompanyWebLauncher");
    private readonly string _settingsFile;
    private readonly string _pidFile;
    private readonly System.Windows.Forms.Timer _timer = new() { Interval = 15_000 };
    private LauncherSettings _settings = new();
    private Process? _backendProcess;
    private string? _projectRoot;

    private Label _statusLabel = null!;
    private Label _detailLabel = null!;
    private Button _toggleButton = null!;
    private Button _openButton = null!;
    private Button _updateButton = null!;
    private CheckBox _startupCheckBox = null!;
    private CheckBox _autoStartCheckBox = null!;
    private CheckBox _scheduleCheckBox = null!;
    private CheckBox _browserCheckBox = null!;
    private ComboBox _addressComboBox = null!;
    private DateTimePicker _startPicker = null!;
    private DateTimePicker _stopPicker = null!;
    private TextBox _logBox = null!;

    public LauncherForm(string[] args)
    {
        _args = args;
        _settingsFile = Path.Combine(_settingsDirectory, "settings.json");
        _pidFile = Path.Combine(_settingsDirectory, "backend.pid");
        Text = AppTitle;
        StartPosition = FormStartPosition.CenterScreen;
        MinimumSize = new Size(640, 580);
        Size = new Size(720, 660);
        AutoScaleMode = AutoScaleMode.Dpi;
        Font = new Font("Microsoft YaHei UI", 9F);
        BackColor = Color.FromArgb(246, 249, 251);
        try { Icon = System.Drawing.Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }
        FormClosing += OnFormClosing;
        Shown += OnShown;
        _timer.Tick += (_, _) => ApplyScheduleAndRefresh();
        BuildUi();
    }

    private void BuildUi()
    {
        var root = new TableLayoutPanel
        {
            Dock = DockStyle.Fill,
            Padding = new Padding(24),
            ColumnCount = 1,
            RowCount = 6,
            BackColor = Color.FromArgb(246, 249, 251)
        };
        root.RowStyles.Add(new RowStyle(SizeType.Absolute, 68));
        root.RowStyles.Add(new RowStyle(SizeType.Absolute, 92));
        root.RowStyles.Add(new RowStyle(SizeType.Absolute, 204));
        root.RowStyles.Add(new RowStyle(SizeType.Absolute, 64));
        root.RowStyles.Add(new RowStyle(SizeType.Percent, 100));
        root.RowStyles.Add(new RowStyle(SizeType.Absolute, 28));
        Controls.Add(root);

        var header = new TableLayoutPanel { Dock = DockStyle.Fill, ColumnCount = 1, RowCount = 2, Margin = new Padding(0) };
        header.RowStyles.Add(new RowStyle(SizeType.Absolute, 40));
        header.RowStyles.Add(new RowStyle(SizeType.Percent, 100));
        var title = new Label { Text = AppTitle, Font = new Font(Font.FontFamily, 17F, FontStyle.Bold), ForeColor = Color.FromArgb(21, 53, 78), Dock = DockStyle.Fill, AutoSize = false, TextAlign = ContentAlignment.MiddleLeft, Margin = new Padding(0) };
        var subtitle = new Label { Text = "管理本机网站服务、开机启动和自动启停", ForeColor = Color.FromArgb(105, 122, 137), Dock = DockStyle.Fill, AutoSize = false, TextAlign = ContentAlignment.MiddleLeft, Margin = new Padding(2, 0, 0, 0) };
        header.Controls.Add(title, 0, 0);
        header.Controls.Add(subtitle, 0, 1);
        root.Controls.Add(header, 0, 0);

        var statusPanel = new TableLayoutPanel { Dock = DockStyle.Fill, BackColor = Color.White, Padding = new Padding(18, 10, 18, 8), ColumnCount = 1, RowCount = 2 };
        statusPanel.RowStyles.Add(new RowStyle(SizeType.Absolute, 32));
        statusPanel.RowStyles.Add(new RowStyle(SizeType.Percent, 100));
        _statusLabel = new Label { Text = "正在检查网站状态…", Font = new Font(Font.FontFamily, 12F, FontStyle.Bold), ForeColor = Color.FromArgb(13, 143, 134), Dock = DockStyle.Fill, AutoSize = false, TextAlign = ContentAlignment.MiddleLeft, Margin = new Padding(0) };
        _detailLabel = new Label { Text = "", ForeColor = Color.FromArgb(105, 122, 137), Dock = DockStyle.Fill, AutoSize = false, TextAlign = ContentAlignment.MiddleLeft, Margin = new Padding(0) };
        statusPanel.Controls.Add(_statusLabel, 0, 0);
        statusPanel.Controls.Add(_detailLabel, 0, 1);
        root.Controls.Add(statusPanel, 0, 1);

        var settingsPanel = new TableLayoutPanel { Dock = DockStyle.Fill, BackColor = Color.White, Padding = new Padding(18, 10, 18, 10), ColumnCount = 2, RowCount = 5 };
        settingsPanel.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 50));
        settingsPanel.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 50));
        settingsPanel.RowStyles.Add(new RowStyle(SizeType.Absolute, 28));
        settingsPanel.RowStyles.Add(new RowStyle(SizeType.Absolute, 38));
        settingsPanel.RowStyles.Add(new RowStyle(SizeType.Absolute, 38));
        settingsPanel.RowStyles.Add(new RowStyle(SizeType.Absolute, 38));
        settingsPanel.RowStyles.Add(new RowStyle(SizeType.Percent, 100));
        var settingsTitle = new Label { Text = "运行设置", Font = new Font(Font.FontFamily, 11F, FontStyle.Bold), ForeColor = Color.FromArgb(21, 53, 78), Dock = DockStyle.Fill, AutoSize = false, TextAlign = ContentAlignment.MiddleLeft, Margin = new Padding(0) };
        settingsPanel.Controls.Add(settingsTitle, 0, 0);
        settingsPanel.SetColumnSpan(settingsTitle, 2);
        _startupCheckBox = new CheckBox { Text = "登录 Windows 时启动控制面板", AutoSize = true, Anchor = AnchorStyles.Left, Margin = new Padding(0, 0, 8, 0) };
        _autoStartCheckBox = new CheckBox { Text = "控制面板启动后自动启动网站", AutoSize = true, Anchor = AnchorStyles.Left, Margin = new Padding(0) };
        _browserCheckBox = new CheckBox { Text = "自动启动网站后打开浏览器", AutoSize = true, Anchor = AnchorStyles.Left, Margin = new Padding(0, 0, 8, 0) };
        _scheduleCheckBox = new CheckBox { Text = "启用每日自动启停", AutoSize = true, Anchor = AnchorStyles.Left, Margin = new Padding(0) };
        settingsPanel.Controls.Add(_startupCheckBox, 0, 1);
        settingsPanel.Controls.Add(_autoStartCheckBox, 1, 1);
        settingsPanel.Controls.Add(_browserCheckBox, 0, 2);
        settingsPanel.Controls.Add(_scheduleCheckBox, 1, 2);
        var addressRow = new FlowLayoutPanel { Dock = DockStyle.Fill, FlowDirection = FlowDirection.LeftToRight, WrapContents = false, AutoSize = true, Margin = new Padding(0), Padding = new Padding(0, 3, 0, 0) };
        addressRow.Controls.Add(new Label { Text = "访问地址", AutoSize = true, ForeColor = Color.FromArgb(105, 122, 137), Margin = new Padding(0, 6, 12, 0) });
        _addressComboBox = new ComboBox { Width = 156, Height = 28, DropDownStyle = ComboBoxStyle.DropDownList, Margin = new Padding(0, 1, 10, 0) };
        addressRow.Controls.Add(_addressComboBox);
        addressRow.Controls.Add(new Label { Text = "127.0.0.1 适合本机或内网穿透，0.0.0.0 允许局域网访问", AutoSize = true, ForeColor = Color.FromArgb(105, 122, 137), Margin = new Padding(0, 6, 0, 0) });
        settingsPanel.Controls.Add(addressRow, 0, 3);
        settingsPanel.SetColumnSpan(addressRow, 2);
        _startPicker = CreateTimePicker();
        _stopPicker = CreateTimePicker();
        var scheduleRow = new FlowLayoutPanel { Dock = DockStyle.Fill, FlowDirection = FlowDirection.LeftToRight, WrapContents = false, AutoSize = true, Margin = new Padding(0), Padding = new Padding(0, 3, 0, 0) };
        scheduleRow.Controls.Add(new Label { Text = "时间段", AutoSize = true, ForeColor = Color.FromArgb(105, 122, 137), Margin = new Padding(0, 6, 12, 0) });
        scheduleRow.Controls.Add(new Label { Text = "开始", AutoSize = true, ForeColor = Color.FromArgb(105, 122, 137), Margin = new Padding(0, 6, 6, 0) });
        scheduleRow.Controls.Add(_startPicker);
        scheduleRow.Controls.Add(new Label { Text = "关闭", AutoSize = true, ForeColor = Color.FromArgb(105, 122, 137), Margin = new Padding(10, 6, 6, 0) });
        scheduleRow.Controls.Add(_stopPicker);
        settingsPanel.Controls.Add(scheduleRow, 0, 4);
        settingsPanel.SetColumnSpan(scheduleRow, 2);
        root.Controls.Add(settingsPanel, 0, 2);

        var actionPanel = new FlowLayoutPanel { Dock = DockStyle.Fill, FlowDirection = FlowDirection.LeftToRight, WrapContents = false, Padding = new Padding(0, 12, 0, 0) };
        _toggleButton = MakeButton("启动网站", 130, true);
        _toggleButton.Click += (_, _) => ToggleWebsite();
        _openButton = MakeButton("打开网页", 110, false);
        _openButton.Click += (_, _) => OpenWebsite();
        _updateButton = MakeButton("检查更新", 110, false);
        _updateButton.Click += async (_, _) => await CheckForUpdatesAsync();
        var saveButton = MakeButton("保存设置", 110, false);
        saveButton.Click += (_, _) => SaveSettingsFromUi();
        var refreshButton = MakeButton("刷新状态", 110, false);
        refreshButton.Click += (_, _) => RefreshStatus();
        actionPanel.Controls.AddRange([_toggleButton, _openButton, _updateButton, saveButton, refreshButton]);
        root.Controls.Add(actionPanel, 0, 3);

        _logBox = new TextBox { Dock = DockStyle.Fill, Multiline = true, ReadOnly = true, ScrollBars = ScrollBars.Vertical, BackColor = Color.White, ForeColor = Color.FromArgb(74, 92, 108), BorderStyle = BorderStyle.FixedSingle, Margin = new Padding(0) };
        root.Controls.Add(_logBox, 0, 4);
        var footer = new Label { Text = "网站地址由上方“访问地址”决定，端口固定为 5000　　配置文件保存在当前 Windows 用户目录", ForeColor = Color.FromArgb(120, 135, 147), AutoSize = false, Dock = DockStyle.Fill, TextAlign = ContentAlignment.MiddleLeft, Margin = new Padding(0) };
        root.Controls.Add(footer, 0, 5);
    }

    private DateTimePicker CreateTimePicker()
    {
        return new DateTimePicker { Format = DateTimePickerFormat.Custom, CustomFormat = "HH:mm", ShowUpDown = true, Width = 86, Height = 27, Margin = new Padding(0, 1, 0, 0) };
    }

    private static Button MakeButton(string text, int width, bool primary)
    {
        return new Button { Text = text, Width = width, Height = 38, FlatStyle = FlatStyle.Flat, BackColor = primary ? Color.FromArgb(13, 143, 134) : Color.White, ForeColor = primary ? Color.White : Color.FromArgb(21, 53, 78), FlatAppearance = { BorderColor = Color.FromArgb(205, 218, 226) }, Margin = new Padding(0, 0, 12, 0) };
    }

    private void OnShown(object? sender, EventArgs e)
    {
        LoadSettings();
        AttachTrackedProcess();
        RefreshStatus();
        _timer.Start();

        if (_args.Any(arg => string.Equals(arg, "--scheduled-start", StringComparison.OrdinalIgnoreCase)))
        {
            Hide();
            StartWebsite(false);
            BeginInvoke(Close);
            return;
        }
        if (_args.Any(arg => string.Equals(arg, "--scheduled-stop", StringComparison.OrdinalIgnoreCase)))
        {
            Hide();
            StopWebsite();
            BeginInvoke(Close);
            return;
        }
        if (_args.Any(arg => string.Equals(arg, "--autostart", StringComparison.OrdinalIgnoreCase)) && _settings.StartWebsiteWithLauncher)
        {
            if (!_settings.ScheduleEnabled || ShouldRunNow(DateTime.Now)) StartWebsite(_settings.OpenBrowserOnStart);
        }
        ApplyScheduleAndRefresh();
    }

    private void LoadSettings()
    {
        try
        {
            Directory.CreateDirectory(_settingsDirectory);
            if (File.Exists(_settingsFile))
            {
                _settings = JsonSerializer.Deserialize<LauncherSettings>(File.ReadAllText(_settingsFile)) ?? new LauncherSettings();
            }
        }
        catch (Exception error)
        {
            AppendLog($"读取配置失败，已使用默认配置。{error.Message}");
            _settings = new LauncherSettings();
        }
        _startupCheckBox.Checked = _settings.StartWithWindows;
        _autoStartCheckBox.Checked = _settings.StartWebsiteWithLauncher;
        _browserCheckBox.Checked = _settings.OpenBrowserOnStart;
        _scheduleCheckBox.Checked = _settings.ScheduleEnabled;
        PopulateListenAddresses();
        _startPicker.Value = DateTime.Today.Add(ParseTime(_settings.StartTime, new TimeSpan(8, 0, 0)));
        _stopPicker.Value = DateTime.Today.Add(ParseTime(_settings.StopTime, new TimeSpan(18, 0, 0)));
    }

    private void SaveSettingsFromUi()
    {
        if (_scheduleCheckBox.Checked && _startPicker.Value.TimeOfDay == _stopPicker.Value.TimeOfDay)
        {
            MessageBox.Show(this, "每日开始和关闭时间不能相同。", "设置无效", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            return;
        }
        var previousAddress = _settings.ListenAddress;
        var wasRunning = IsWebsiteRunning();
        var selectedAddress = _addressComboBox.SelectedItem as string ?? "127.0.0.1";
        if (!IsUsableListenAddress(selectedAddress))
        {
            MessageBox.Show(this, "请选择本机可用的 IPv4 地址。", "访问地址无效", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            return;
        }
        _settings = new LauncherSettings
        {
            StartWithWindows = _startupCheckBox.Checked,
            StartWebsiteWithLauncher = _autoStartCheckBox.Checked,
            OpenBrowserOnStart = _browserCheckBox.Checked,
            ScheduleEnabled = _scheduleCheckBox.Checked,
            StartTime = _startPicker.Value.ToString("HH:mm"),
            StopTime = _stopPicker.Value.ToString("HH:mm"),
            ListenAddress = selectedAddress
        };
        try
        {
            Directory.CreateDirectory(_settingsDirectory);
            File.WriteAllText(_settingsFile, JsonSerializer.Serialize(_settings, new JsonSerializerOptions { WriteIndented = true }), Encoding.UTF8);
            UpdateWindowsStartup();
            string? scheduleWarning = null;
            try
            {
                UpdateScheduledTasks();
            }
            catch (Exception error)
            {
                scheduleWarning = error.Message;
                AppendLog($"Windows 计划任务未能更新：{error.Message}");
            }
            AppendLog("设置已保存。");
            if (wasRunning && !string.Equals(previousAddress, _settings.ListenAddress, StringComparison.OrdinalIgnoreCase))
            {
                AppendLog("访问地址已变化，正在重新启动网站服务。");
                StopWebsite();
                StartWebsite(false);
            }
            else
            {
                ApplyScheduleAndRefresh();
            }
            var message = scheduleWarning is null
                ? "设置已保存。"
                : $"设置已保存，但 Windows 计划任务未能更新。控制台保持运行时仍会按时间自动启停。\n\n{scheduleWarning}";
            MessageBox.Show(this, message, scheduleWarning is null ? "保存成功" : "部分保存", MessageBoxButtons.OK, scheduleWarning is null ? MessageBoxIcon.Information : MessageBoxIcon.Warning);
        }
        catch (Exception error)
        {
            MessageBox.Show(this, $"保存设置失败\n{error.Message}", "保存失败", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }

    private void UpdateWindowsStartup()
    {
        using var key = Registry.CurrentUser.CreateSubKey(RunRegistryPath);
        if (key is null) throw new InvalidOperationException("无法写入 Windows 开机启动项。");
        if (_settings.StartWithWindows)
        {
            key.SetValue(RunRegistryName, $"\"{Application.ExecutablePath}\" --autostart");
        }
        else
        {
            key.DeleteValue(RunRegistryName, false);
        }
    }

    private void UpdateScheduledTasks()
    {
        RunSchtasks(new[] { "/Delete", "/TN", StartTaskName, "/F" }, ignoreFailure: true);
        RunSchtasks(new[] { "/Delete", "/TN", StopTaskName, "/F" }, ignoreFailure: true);
        if (!_settings.ScheduleEnabled) return;
        var executable = Application.ExecutablePath;
        CreateScheduledTask(StartTaskName, _settings.StartTime, $"\"{executable}\" --scheduled-start");
        CreateScheduledTask(StopTaskName, _settings.StopTime, $"\"{executable}\" --scheduled-stop");
    }

    private static void CreateScheduledTask(string taskName, string time, string command)
    {
        RunSchtasks("/Create", "/F", "/SC", "DAILY", "/TN", taskName, "/ST", time, "/TR", command);
    }

    private static void RunSchtasks(params string[] arguments)
    {
        RunSchtasks(arguments, false);
    }

    private static void RunSchtasks(string[] arguments, bool ignoreFailure)
    {
        using var process = new Process();
        process.StartInfo = new ProcessStartInfo
        {
            FileName = "schtasks.exe",
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true
        };
        foreach (var argument in arguments) process.StartInfo.ArgumentList.Add(argument);
        process.Start();
        process.WaitForExit(8_000);
        if (!ignoreFailure && process.ExitCode != 0)
        {
            var error = process.StandardError.ReadToEnd().Trim();
            throw new InvalidOperationException($"Windows 计划任务操作失败。{error}");
        }
    }

    private void ToggleWebsite()
    {
        if (IsWebsiteRunning()) StopWebsite();
        else StartWebsite(false);
    }

    private void StartWebsite(bool openBrowser)
    {
        if (IsWebsiteRunning())
        {
            AppendLog("网站已经在运行。");
            if (openBrowser) OpenWebsite();
            RefreshStatus();
            return;
        }
        _projectRoot ??= FindProjectRoot();
        if (_projectRoot is null)
        {
            ShowStartError("找不到项目目录。请将控制台 EXE 放在项目目录内，或放入项目目录的 dist 文件夹。");
            return;
        }
        var serverFile = Path.Combine(_projectRoot, "backend", "src", "server.js");
        var node = FindNodeExecutable(_projectRoot);
        if (node is null)
        {
            ShowStartError("找不到 Node.js。请安装 Node.js 22.5 或更高版本，或把 node.exe 放在控制台 EXE 同目录。");
            return;
        }
        try
        {
            var process = new Process();
            process.StartInfo = new ProcessStartInfo
            {
                FileName = node,
                WorkingDirectory = _projectRoot,
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardOutput = true,
                RedirectStandardError = true
            };
            process.StartInfo.ArgumentList.Add(serverFile);
            process.StartInfo.Environment["HOST"] = _settings.ListenAddress;
            process.StartInfo.Environment["PORT"] = WebsitePort.ToString();
            process.OutputDataReceived += (_, e) => { if (!string.IsNullOrWhiteSpace(e.Data)) AppendLog(e.Data); };
            process.ErrorDataReceived += (_, e) => { if (!string.IsNullOrWhiteSpace(e.Data)) AppendLog($"错误：{e.Data}"); };
            process.EnableRaisingEvents = true;
            process.Exited += (_, _) => BeginInvoke(() => RefreshStatus());
            process.Start();
            process.BeginOutputReadLine();
            process.BeginErrorReadLine();
            _backendProcess = process;
            Directory.CreateDirectory(_settingsDirectory);
            File.WriteAllText(_pidFile, process.Id.ToString());
            AppendLog($"网站已启动，进程编号 {process.Id}。");
            if (openBrowser) BeginInvoke(OpenWebsite);
            BeginInvoke(RefreshStatus);
        }
        catch (Exception error)
        {
            ShowStartError($"网站启动失败。{error.Message}");
        }
    }

    private void StopWebsite()
    {
        try
        {
            var process = _backendProcess;
            if (process is null || process.HasExited)
            {
                process = ReadTrackedProcess();
            }
            if (process is not null && !process.HasExited)
            {
                process.Kill(entireProcessTree: true);
                process.WaitForExit(5_000);
                AppendLog($"网站已关闭，进程编号 {process.Id}。");
            }
            else if (IsPortOpen())
            {
                AppendLog("检测到 5000 端口被其他程序占用，未执行强制关闭。");
            }
            _backendProcess = null;
            if (File.Exists(_pidFile)) File.Delete(_pidFile);
        }
        catch (Exception error)
        {
            AppendLog($"关闭网站失败：{error.Message}");
        }
        RefreshStatus();
    }

    private void AttachTrackedProcess()
    {
        var process = ReadTrackedProcess();
        if (process is not null && !process.HasExited) _backendProcess = process;
    }

    private Process? ReadTrackedProcess()
    {
        try
        {
            if (!File.Exists(_pidFile)) return null;
            if (!int.TryParse(File.ReadAllText(_pidFile), out var pid)) return null;
            var process = Process.GetProcessById(pid);
            return process.ProcessName.Equals("node", StringComparison.OrdinalIgnoreCase) ? process : null;
        }
        catch
        {
            return null;
        }
    }

    private bool IsWebsiteRunning()
    {
        if (_backendProcess is not null && !_backendProcess.HasExited) return true;
        var tracked = ReadTrackedProcess();
        if (tracked is not null && !tracked.HasExited)
        {
            _backendProcess = tracked;
            return true;
        }
        return IsPortOpen();
    }

    private static bool IsPortOpen()
    {
        try
        {
            using var client = new TcpClient();
            var task = client.ConnectAsync("127.0.0.1", WebsitePort);
            return task.Wait(400) && client.Connected;
        }
        catch
        {
            return false;
        }
    }

    private void RefreshStatus()
    {
        var running = IsWebsiteRunning();
        _statusLabel.Text = running ? "网站运行中" : "网站已关闭";
        _statusLabel.ForeColor = running ? Color.FromArgb(13, 143, 134) : Color.FromArgb(190, 91, 65);
        _toggleButton.Text = running ? "关闭网站" : "启动网站";
        _openButton.Enabled = running;
        _detailLabel.Text = running ? $"服务地址 {GetBrowserUrl()}　　监听 {_settings.ListenAddress}　　可通过“打开网页”访问" : $"点击“启动网站”即可启动 {_settings.ListenAddress} 的网站服务";
    }

    private void ApplyScheduleAndRefresh()
    {
        if (_settings.ScheduleEnabled)
        {
            var shouldRun = ShouldRunNow(DateTime.Now);
            if (shouldRun && !IsWebsiteRunning()) StartWebsite(_settings.OpenBrowserOnStart);
            if (!shouldRun && IsWebsiteRunning()) StopWebsite();
        }
        RefreshStatus();
    }

    private bool ShouldRunNow(DateTime now)
    {
        var start = ParseTime(_settings.StartTime, new TimeSpan(8, 0, 0));
        var stop = ParseTime(_settings.StopTime, new TimeSpan(18, 0, 0));
        var current = now.TimeOfDay;
        return start < stop ? current >= start && current < stop : current >= start || current < stop;
    }

    private static TimeSpan ParseTime(string value, TimeSpan fallback)
    {
        return TimeSpan.TryParse(value, out var result) ? result : fallback;
    }

    private void OpenWebsite()
    {
        if (!IsWebsiteRunning())
        {
            AppendLog("网站尚未运行，请先启动网站。");
            return;
        }
        Process.Start(new ProcessStartInfo(GetBrowserUrl()) { UseShellExecute = true });
    }

    private async Task CheckForUpdatesAsync()
    {
        _updateButton.Enabled = false;
        try
        {
            AppendLog("正在检查 GitHub 上的版本信息。");
            using var client = CreateUpdateHttpClient();
            using var response = await client.GetAsync(RemoteManifestUrl, HttpCompletionOption.ResponseHeadersRead);
            response.EnsureSuccessStatusCode();
            var manifest = JsonSerializer.Deserialize<UpdateManifest>(await response.Content.ReadAsStringAsync())
                ?? throw new InvalidOperationException("版本信息格式无效。");
            var localVersion = ParseApplicationVersion(ReadLocalVersion());
            var remoteVersion = ParseApplicationVersion(manifest.Version);
            if (remoteVersion <= localVersion)
            {
                AppendLog($"当前已经是最新版本 {localVersion}。");
                MessageBox.Show(this, $"当前已经是最新版本 {localVersion}。", "检查更新", MessageBoxButtons.OK, MessageBoxIcon.Information);
                return;
            }

            var notes = string.IsNullOrWhiteSpace(manifest.ReleaseNotes) ? "" : $"\n\n更新内容\n{manifest.ReleaseNotes}";
            var confirmation = MessageBox.Show(this, $"发现新版本 {remoteVersion}，当前版本为 {localVersion}。{notes}\n\n更新时会保留数据库内容。", "发现新版本", MessageBoxButtons.YesNo, MessageBoxIcon.Information);
            if (confirmation != DialogResult.Yes) return;
            await DownloadAndLaunchUpdateAsync(client, manifest);
        }
        catch (Exception error)
        {
            AppendLog($"检查更新失败：{error.Message}");
            MessageBox.Show(this, $"检查更新失败\n{error.Message}", "更新失败", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        finally
        {
            if (!IsDisposed) _updateButton.Enabled = true;
        }
    }

    private async Task DownloadAndLaunchUpdateAsync(HttpClient client, UpdateManifest manifest)
    {
        var updateDirectory = Path.Combine(_settingsDirectory, "updates");
        Directory.CreateDirectory(updateDirectory);
        var packagePath = Path.Combine(updateDirectory, $"company-web-{manifest.Version}.zip");
        var packageUrl = string.IsNullOrWhiteSpace(manifest.PackageUrl) ? DefaultPackageUrl : manifest.PackageUrl;
        var checksumUrl = string.IsNullOrWhiteSpace(manifest.ChecksumUrl) ? DefaultChecksumUrl : manifest.ChecksumUrl;

        AppendLog("正在下载更新包，请稍候。");
        using (var response = await client.GetAsync(packageUrl, HttpCompletionOption.ResponseHeadersRead))
        {
            response.EnsureSuccessStatusCode();
            await using var input = await response.Content.ReadAsStreamAsync();
            await using var output = File.Create(packagePath);
            await input.CopyToAsync(output);
        }

        AppendLog("正在校验更新包。");
        using (var checksumResponse = await client.GetAsync(checksumUrl, HttpCompletionOption.ResponseHeadersRead))
        {
            checksumResponse.EnsureSuccessStatusCode();
            var expectedHash = (await checksumResponse.Content.ReadAsStringAsync()).Split([' ', '\t', '\r', '\n'], StringSplitOptions.RemoveEmptyEntries).FirstOrDefault();
            if (string.IsNullOrWhiteSpace(expectedHash)) throw new InvalidOperationException("更新包校验文件为空。");
            var actualHash = await ComputeSha256Async(packagePath);
            if (!string.Equals(expectedHash, actualHash, StringComparison.OrdinalIgnoreCase))
            {
                throw new InvalidOperationException("更新包校验失败，文件可能已损坏或被替换。");
            }
        }

        var helperPath = Path.Combine(_settingsDirectory, "apply-update.ps1");
        File.WriteAllText(helperPath, BuildUpdateScript(), new UTF8Encoding(encoderShouldEmitUTF8Identifier: true));
        StopWebsite();
        if (IsWebsiteRunning()) throw new InvalidOperationException("网站服务未能关闭，已取消更新以避免文件冲突。");
        var helper = new ProcessStartInfo
        {
            FileName = "powershell.exe",
            WorkingDirectory = AppContext.BaseDirectory,
            UseShellExecute = false,
            CreateNoWindow = true
        };
        helper.ArgumentList.Add("-NoProfile");
        helper.ArgumentList.Add("-ExecutionPolicy");
        helper.ArgumentList.Add("Bypass");
        helper.ArgumentList.Add("-File");
        helper.ArgumentList.Add(helperPath);
        helper.ArgumentList.Add("-LauncherPid");
        helper.ArgumentList.Add(Environment.ProcessId.ToString());
        helper.ArgumentList.Add("-AppRoot");
        helper.ArgumentList.Add(AppContext.BaseDirectory.TrimEnd(Path.DirectorySeparatorChar));
        helper.ArgumentList.Add("-PackagePath");
        helper.ArgumentList.Add(packagePath);
        helper.ArgumentList.Add("-LauncherPath");
        helper.ArgumentList.Add(Application.ExecutablePath);
        Process.Start(helper);
        AppendLog("更新文件已下载，控制面板将关闭并完成更新。");
        BeginInvoke(Close);
    }

    private static HttpClient CreateUpdateHttpClient()
    {
        var client = new HttpClient { Timeout = TimeSpan.FromMinutes(15) };
        client.DefaultRequestHeaders.UserAgent.ParseAdd("CompanyWebLauncher/1.0");
        return client;
    }

    private static async Task<string> ComputeSha256Async(string path)
    {
        await using var stream = File.OpenRead(path);
        using var sha256 = SHA256.Create();
        var hash = await sha256.ComputeHashAsync(stream);
        return Convert.ToHexString(hash).ToLowerInvariant();
    }

    private static Version ParseApplicationVersion(string value)
    {
        var normalized = value.Trim().TrimStart('v', 'V');
        return Version.TryParse(normalized, out var version) ? version : throw new InvalidOperationException($"版本号无效：{value}");
    }

    private static string ReadLocalVersion()
    {
        try
        {
            var versionPath = Path.Combine(AppContext.BaseDirectory, "version.json");
            if (File.Exists(versionPath))
            {
                var manifest = JsonSerializer.Deserialize<UpdateManifest>(File.ReadAllText(versionPath));
                if (!string.IsNullOrWhiteSpace(manifest?.Version)) return manifest.Version;
            }
        }
        catch
        {
            // 读取失败时回退到内置版本。
        }
        return FallbackVersion;
    }

    private static string BuildUpdateScript()
    {
        return """
param(
    [Parameter(Mandatory = $true)][int]$LauncherPid,
    [Parameter(Mandatory = $true)][string]$AppRoot,
    [Parameter(Mandatory = $true)][string]$PackagePath,
    [Parameter(Mandatory = $true)][string]$LauncherPath
)
$ErrorActionPreference = 'Stop'
$stage = Join-Path ([IO.Path]::GetTempPath()) ('CompanyWebUpdate-' + [Guid]::NewGuid().ToString('N'))
$backupRoot = Join-Path $env:LOCALAPPDATA 'CompanyWebLauncher\backups'
try {
    try { Wait-Process -Id $LauncherPid -Timeout 30 -ErrorAction SilentlyContinue } catch { }
    New-Item -ItemType Directory -Path $stage -Force | Out-Null
    Expand-Archive -LiteralPath $PackagePath -DestinationPath $stage -Force
    $newLauncher = Join-Path $stage 'CompanyWebLauncher.exe'
    if (-not (Test-Path -LiteralPath $newLauncher)) { throw '更新包中缺少 CompanyWebLauncher.exe。' }

    $databaseDirectory = Join-Path $AppRoot 'backend\data'
    $databaseFile = Join-Path $databaseDirectory 'freight.db'
    if (Test-Path -LiteralPath $databaseFile) {
        New-Item -ItemType Directory -Path $backupRoot -Force | Out-Null
        $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
        Copy-Item -LiteralPath $databaseFile -Destination (Join-Path $backupRoot ('freight-' + $stamp + '.db')) -Force
        foreach ($sidecar in @('freight.db-wal', 'freight.db-shm')) {
            $sidecarPath = Join-Path $databaseDirectory $sidecar
            if (Test-Path -LiteralPath $sidecarPath) { Copy-Item -LiteralPath $sidecarPath -Destination (Join-Path $backupRoot ($stamp + '-' + $sidecar)) -Force }
        }
    }

    Get-ChildItem -LiteralPath $stage -Force | ForEach-Object {
        if ($_.Name -eq 'backend') {
            $backendTarget = Join-Path $AppRoot 'backend'
            New-Item -ItemType Directory -Path $backendTarget -Force | Out-Null
            Get-ChildItem -LiteralPath $_.FullName -Force | Where-Object { $_.Name -ne 'data' } | ForEach-Object {
                Copy-Item -LiteralPath $_.FullName -Destination (Join-Path $backendTarget $_.Name) -Recurse -Force
            }
        } else {
            Copy-Item -LiteralPath $_.FullName -Destination (Join-Path $AppRoot $_.Name) -Recurse -Force
        }
    }
    Remove-Item -LiteralPath $PackagePath -Force -ErrorAction SilentlyContinue
    Start-Process -FilePath (Join-Path $AppRoot 'CompanyWebLauncher.exe') -WorkingDirectory $AppRoot
} catch {
    $logPath = Join-Path $env:LOCALAPPDATA 'CompanyWebLauncher\update-error.log'
    [IO.File]::WriteAllText($logPath, $_.Exception.ToString())
        try { Start-Process -FilePath $LauncherPath -WorkingDirectory $AppRoot } catch { }
} finally {
    Remove-Item -LiteralPath $stage -Recurse -Force -ErrorAction SilentlyContinue
}
""";
    }

    private void PopulateListenAddresses()
    {
        var addresses = GetAvailableListenAddresses();
        _addressComboBox.Items.Clear();
        _addressComboBox.Items.AddRange(addresses.ToArray());
        var selected = addresses.Contains(_settings.ListenAddress, StringComparer.OrdinalIgnoreCase)
            ? _settings.ListenAddress
            : "127.0.0.1";
        _addressComboBox.SelectedItem = selected;
        _settings.ListenAddress = selected;
    }

    private static List<string> GetAvailableListenAddresses()
    {
        var addresses = new List<string> { "127.0.0.1" };
        var localAddresses = new List<IPAddress>();
        try
        {
            foreach (var networkInterface in NetworkInterface.GetAllNetworkInterfaces().Where(item => item.OperationalStatus == OperationalStatus.Up))
            {
                localAddresses.AddRange(networkInterface.GetIPProperties().UnicastAddresses.Select(item => item.Address));
            }
        }
        catch
        {
            // 读取网卡地址失败时继续使用 DNS 查询结果。
        }
        try
        {
            localAddresses.AddRange(Dns.GetHostEntry(Dns.GetHostName()).AddressList);
        }
        catch
        {
            // DNS 查询失败时仍保留已读取的网卡地址。
        }
        foreach (var address in localAddresses
            .Where(address => address.AddressFamily == AddressFamily.InterNetwork && !IPAddress.IsLoopback(address))
            .Select(address => address.ToString())
            .Where(address => !address.StartsWith("169.254.", StringComparison.Ordinal))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .OrderBy(address => address, StringComparer.OrdinalIgnoreCase))
        {
            if (!addresses.Contains(address, StringComparer.OrdinalIgnoreCase)) addresses.Add(address);
        }
        addresses.Add("0.0.0.0");
        return addresses;
    }

    private static bool IsUsableListenAddress(string value)
    {
        if (!IPAddress.TryParse(value, out var address) || address.AddressFamily != AddressFamily.InterNetwork) return false;
        if (IPAddress.IsLoopback(address) || address.Equals(IPAddress.Any)) return true;
        return GetAvailableListenAddresses().Contains(value, StringComparer.OrdinalIgnoreCase);
    }

    private string GetBrowserUrl()
    {
        var browserHost = string.Equals(_settings.ListenAddress, "0.0.0.0", StringComparison.OrdinalIgnoreCase)
            ? "127.0.0.1"
            : _settings.ListenAddress;
        return $"http://{browserHost}:{WebsitePort}";
    }

    private string? FindProjectRoot()
    {
        var candidates = new List<string>();
        var current = new DirectoryInfo(AppContext.BaseDirectory);
        for (var index = 0; current is not null && index < 6; index++, current = current.Parent) candidates.Add(current.FullName);
        candidates.Add(Environment.CurrentDirectory);
        foreach (var candidate in candidates.Distinct(StringComparer.OrdinalIgnoreCase))
        {
            if (File.Exists(Path.Combine(candidate, "backend", "src", "server.js")) && File.Exists(Path.Combine(candidate, "frontend", "index.html"))) return candidate;
        }
        return null;
    }

    private static string? FindNodeExecutable(string projectRoot)
    {
        var configured = Environment.GetEnvironmentVariable("COMPANY_WEB_NODE");
        var candidates = new[] { configured, Path.Combine(AppContext.BaseDirectory, "node.exe"), Path.Combine(projectRoot, "node.exe"), "node.exe" };
        foreach (var candidate in candidates.Where(value => !string.IsNullOrWhiteSpace(value)))
        {
            try
            {
                if (candidate == "node.exe") return candidate;
                if (File.Exists(candidate)) return candidate;
            }
            catch { }
        }
        return null;
    }

    private void ShowStartError(string message)
    {
        AppendLog(message);
        MessageBox.Show(this, message, "无法启动网站", MessageBoxButtons.OK, MessageBoxIcon.Error);
        RefreshStatus();
    }

    private void AppendLog(string message)
    {
        if (IsDisposed) return;
        if (InvokeRequired)
        {
            try { BeginInvoke(() => AppendLog(message)); } catch { }
            return;
        }
        _logBox.AppendText($"[{DateTime.Now:HH:mm:ss}] {message}{Environment.NewLine}");
        _logBox.SelectionStart = _logBox.TextLength;
        _logBox.ScrollToCaret();
    }

    private void OnFormClosing(object? sender, FormClosingEventArgs e)
    {
        _timer.Stop();
        if (_backendProcess is not null && !_backendProcess.HasExited)
        {
            AppendLog("控制面板已关闭，网站服务继续运行。再次打开控制台可继续管理。");
            _backendProcess = null;
        }
    }
}
