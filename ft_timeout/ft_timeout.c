#include <unistd.h>
#include <stdio.h>
#include <sys/wait.h>
#include <signal.h>
#include <stdlib.h>
#include <errno.h>

/* 
`fork(2)`
`exec(3)`
`waitpid(2)`
`kill(2)`
`alarm(2)`
`sigaction(2)`.
*/

static void alive(int signum) { (void)signum; }

int main(int ac, char **av) {
	if (ac < 3)
		return fprintf(stderr, "Usage: ./ft_timeout <secondes> <commande> [arguments...]");

	int status;
	pid_t child_pid = fork();

	if (child_pid == -1)
		return fprintf(stderr, "Error: can't create child process");
	if (!child_pid) {
		setpgid(0, 0);
		execvp(av[2], av + 2);
		return 127;
	} else {
		struct sigaction action = {0};
		action.sa_handler = alive;
		sigaction(SIGALRM, &action, NULL);
		alarm((unsigned int)atol(av[1]));
		if (waitpid(child_pid, &status, 0) == -1
			&& errno == EINTR) {
			kill(-child_pid, SIGTERM);
			return 124;
		}
		else
			alarm(0);
	}
	return WIFEXITED(status)
			? WEXITSTATUS(status)
			: (WIFSIGNALED(status)
				? 128 + WTERMSIG(status)
				: 0
			);
}