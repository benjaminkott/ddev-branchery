:navigation-title: Syncing and removing

..  _sync-and-remove:

====================
Syncing and removing
====================

The data of a worktree replaced, and a worktree taken away.

..  _operations-sync:

sync
====

``ddev branchery database:sync <name> [--from=<worktree>]`` ·
``POST /api/worktrees/<name>/sync``

Replaces the worktree's data with the project checkout's, or another
worktree's. The code is not touched, and neither are files outside what
``data.needs`` names.

#.  **Copying** ``<source>`` **into** ``<target>``. How far this branch is
    behind the source is reported first, because that is what explains errors
    afterwards. The dump is taken, then the target is dropped and made anew,
    then the dump is loaded — in that order, so a dump that fails leaves the
    old data where it was.

#.  **Putting the addresses back.** Site configuration the branch does not
    keep under version control comes along from the source, and every
    ``https://….ddev.site`` in it is rewritten to this worktree's address. A
    committed one is left as it is, with a line in the log; see
    :ref:`data-source-and-site-addresses`.

#.  **Fitting the data to this code** (**config** ``migrate``).

#.  **Flushing caches** (**config**).

..  _operations-account:

account
=======

``ddev branchery worktree:account <name>`` ·
``POST /api/worktrees/<name>/account``

Makes this worktree an administrator whose password is known: its own name, and
the password :ref:`the project names <configuration-basic>` — ``#Password1``
where it names none. Nothing else about the worktree is touched.

A worktree that inherited a database inherited the accounts in it, and their
passwords belong to whoever set them; a fresh installation has one this made
already. So the page states a login only where there is one to state, and offers
this where there is not.

#.  **Making an account** (**config** ``account``). What that means is the
    project's, and the shipped TYPO3 profiles drop an account of that name first
    — the core refuses a username that is taken and has no command that changes
    one it finds, so a second press would otherwise fail on what the first made.

Offered only where the configuration says how an account is made here, and never
on the project's own checkout: that database is the developer's, not a copy.

..  _operations-remove:

remove
======

``ddev branchery worktree:remove <name> [--force]`` · ``DELETE /api/worktrees/<name>``

Nothing that exists only in the worktree is lost unless ``--force`` says so
(``{"force": true}`` through the API). Before anything is touched, a worktree
with uncommitted changes is refused, and so is one on no branch whose commits
no branch, tag or remote holds. A branch the removal would delete stays where
commits on it are nowhere else, and the log says how to let go of it. A commit
that was rebased or cherry-picked onto another branch is kept there, under
whatever hash — :ref:`architecture-copies` says how that is told. The
question in the interface names what goes and sends ``force`` only for that.

#.  **Removing database.** ``DROP DATABASE IF EXISTS branchery_<name>``.

#.  **Removing worktree.** ``git worktree remove --force``, the directory, and
    the branch the worktree cut (``git branch -D``): the one a fork made, or
    the local branch an add made of one that was only on the remote. A branch
    that was here before the worktree stays, and so does everything of a
    worktree that has wandered onto a patch — the patch's branch and the one it
    was made for. The question before the press says which. Where git refuses
    the worktree — one holding a submodule, or a locked one — the directory goes
    anyway and its entry is dropped, that one alone. A branch git will not delete ends the
    operation as failed, after the cleaning up.

#.  **Cleaning up.** Docroot link, metadata, PHP pool assignment, the
    ``ddev describe`` block, and the worktree's operation history. Only the
    removal's own log stays, until the name is used again.

The list offers finished worktrees — branches merged into the project's own or
into the one they were cut from, and branches deleted from the remote — for removal together, which is this
operation once per worktree. Nothing with uncommitted work in it is offered.
