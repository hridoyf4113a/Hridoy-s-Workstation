
# ███████╗███████╗██╗  ██╗
# ╚══███╔╝██╔════╝██║  ██║
#   ███╔╝ ███████╗███████║
#  ███╔╝  ╚════██║██╔══██║
# ███████╗███████║██║  ██║
# ╚══════╝╚══════╝╚═╝  ╚═╝
##########################
# Lines configured by zsh-newuser-install
HISTFILE=~/.histfile
HISTSIZE=10000
SAVEHIST=10000
# End of lines configured by zsh-newuser-install
# The following lines were added by compinstall
zstyle :compinstall filename '~/.zshrc'
zstyle ':completion:*' matcher-list 'm:{a-z}={A-Z}'

autoload -Uz compinit
compinit
# End of lines added by compinstall

###################################
#     Plugins 
###################################
source /usr/share/zsh/plugins/zsh-syntax-highlighting/zsh-syntax-highlighting.plugin.zsh
source /usr/share/zsh/plugins/zsh-autosuggestions/zsh-autosuggestions.plugin.zsh
source <(fzf --zsh)

###################################
#      exclusive settings
###################################
# vi mode
bindkey -v
export KEYTIMEOUT=1

# language and unicode
export LC_ALL=en_US.UTF-8
export LANG=en_US.UTF-8
export GROFF_NO_SGR=1
# Editor
export EDITOR=nvim
export VISUAL=nvim
export TERM=xterm-256color

## Editing command line in vim
autoload -z edit-command-line
zle -N edit-command-line
bindkey -M  vicmd v edit-command-line

# Keybindings
bindkey  "^[[H"   beginning-of-line
bindkey  "^[[F"   end-of-line
bindkey  "^[[3~"  delete-char

###################################
#    Exporting Paths
###################################
export PATH="$HOME/.local/bin:$PATH"
###################################
#     Aliases
###################################
alias hypc="z ~/.local/share/dotfiles/config/hypr"
alias ff="firefox-developer-edition"


## Universal
alias lsd="eza --icons"
alias la="ls -la"
alias v="nvim"
alias vv="nvim ."
alias xx="exit"
alias cc="clear"
alias cls="clear"
alias pick="hyprpicker"
alias exh="hyprctl dispatch exit"
alias boot="reboot"
export ZSH="$HOME/.oh-my-zsh"
alias lg="lazygit"
alias gg="fg"
alias ins='nvim $(fzf -m --preview="bat --theme=gruvbox-dark --color=always {}")'
alias xxX="shutdown now"
## Arch
alias up="yay -Syyu"
alias ref="yay -Syy"
alias search="yay -Ss"
alias pacs="yay -Q | wc -l"
alias list="yay -Q"
alias aur_list="yay -Qm"

###################################
#         Tmux
###################################
alias tn="tmux new -s"
alias tls="tmux ls"
alias trename="tmux rename-session -t"
alias ta="tmux a -t"
alias td="tmux detatch"
alias tsx="tmux kill-server"
alias tx="tmux kill-session -t"
alias sx="kill-session -t"

alias mus='
  tmux new-session -d -s cmusic "cmus" \
    \; split-window -v  -l 12 -d "cava" \
    \; attach -t cmusic
'
eval "$(starship init zsh)"





ZSH_THEME="robbyrussell"

plugins=(git)

source $ZSH/oh-my-zsh.sh

alias set="nvim ~/.zshrc"
alias load="source ~/.zshrc"

# Initialize zoxide
eval "$(zoxide init zsh)"

# MPD Setup
alias music="ncmpcpp"
alias play="mpc play"
alias pause="mpc pause"
alias stop="mpc stop"
alias next="mpc next"
alias prev="mpc prev"
alias vol="mpc vol"
alias seek="mpc seek 0"

# Mongodb with Docker
alias drm="docker start mongodb"
alias dsm="docker stop mongodb"
alias dps="docker ps"

alias wsdir="~/.local/share/dotfiles/"

# bun completions
[ -s "/home/hridoy004/.bun/_bun" ] && source "/home/hridoy004/.bun/_bun"

# bun
export BUN_INSTALL="$HOME/.bun"
export PATH="$BUN_INSTALL/bin:$PATH"


# Load nvm safely in Zsh using bash
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  # Use bash to source nvm, avoiding hash errors in Zsh
  source <(bash -c "source '$NVM_DIR/nvm.sh'; typeset -f nvm | tail -n +1")
fi
