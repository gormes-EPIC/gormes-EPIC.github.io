# Linux Exercises

<flash-cards title="Unit 0 Vocabulary">
<flash-card term="terminal">A window where you type commands to your computer instead of clicking on things</flash-card>
<flash-card term="command">One instruction, like <code>ls</code>. Type it, press Enter, and the computer runs it.</flash-card>
<flash-card term="folder (directory)">A container that holds files and other folders</flash-card>
<flash-card term="path">Directions to a file or folder, written as folder names separated by slashes, like <code>/home/epic_cs/Desktop</code></flash-card>
<flash-card term="home folder (`~`)">Your own folder, where your Desktop, Documents, and Downloads live</flash-card>
<flash-card term="`cd <directory>`">Changes the working directory</flash-card>
<flash-card term="`ls`">Lists all the files in the current directory</flash-card>
<flash-card term="`pwd`">Prints the current working directory of the user</flash-card>
<flash-card term="`cat <filename>`">Shows the contents of a file</flash-card>
<flash-card term="`man <command>`">Opens the manual entry for a given command</flash-card>
<flash-card term="`file`">Determines and displays the type of a given file's content</flash-card>
<flash-card term="`find`">Recursively locates files and directories based on criteria</flash-card>
<flash-card term="`du`">Reports the amount of disk space used by files and directories</flash-card>
<flash-card term="`grep <pattern>`">Searches its input for lines containing a specific pattern defined by the user</flash-card>
<flash-card term="in-line text editor">A program that edits text files from within the terminal</flash-card>
<flash-card term="`nano <filename>`">A simple program to edit files from the terminal</flash-card>
<flash-card term="`vi <filename>`">Another program to edit files from the terminal</flash-card>
<flash-card term="`wget <link>`">A program that downloads files</flash-card>
<flash-card term="`cron`">A time-based job scheduler built into Linux</flash-card>
<flash-card term="`crontab`">The file that stores a user's scheduled cron jobs</flash-card>
<flash-card term="`* * * * *`">The five-field cron time syntax: minute, hour, day of month, month, day of week</flash-card>
<flash-card term="`@reboot`">A special cron schedule that runs a job once at startup</flash-card>
<flash-card term="`>>`">Appends output to a file instead of overwriting it</flash-card>
</flash-cards>

## Exercise 1

What command do you use to display your current location (the path of the directory you are currently in) within the filesystem?

<details>
<summary>Click here to view the answer</summary>

`pwd` (Print Working Directory)

</details>

## Exercise 2

How do you list all files and directories in your current location, including the hidden ones?

<details>
<summary>Click here to view the answer</summary>

`ls -a` (or `ls -al` for a long, detailed list)

</details>

## Exercise 3

What command would you use to create a new directory named `project`?

<details>
<summary>Click here to view the answer</summary>

`mkdir project`

</details>

## Exercise 4

Assuming you are in your home directory, what command do you use to navigate into the newly created `project_files` directory?

<details>
<summary>Click here to view the answer</summary>

`cd project_files`

</details>

## Exercise 5

How do you quickly create an empty file named `notes.txt`?

<details>
<summary>Click here to view the answer</summary>

`touch notes.txt`

</details>

## Exercise 6

What command would you use to copy `notes.txt` and create a duplicate file named `backup.txt` in the same directory?

<details>
<summary>Click here to view the answer</summary>

`cp notes.txt backup.txt`

</details>

## Exercise 7

You realized `notes.txt` is a bad name. What command do you use to rename `notetxt` to `readme.txt`?

<details>
<summary>Click here to view the answer</summary>

`mv notes.txt readme.txt`

</details>

## Exercise 8

You no longer need `backup.txt`. What command do you use to permanently delete it?

<details>
<summary>Click here to view the answer</summary>

`rm backup.txt`

</details>

## Exercise 9

How do you display the entire text content of `readme.txt` directly in the terminal?

<details>
<summary>Click here to view the answer</summary>

`cat readme.txt`

</details>

## Exercise 10

Your terminal window is getting cluttered with previous commands and outputs. What command do you type to tidy it up and give yourself a blank slate?

<details>
<summary>Click here to view the answer</summary>

`clear` (You can also use the keyboard shortcut `Ctrl + L`)

</details>
