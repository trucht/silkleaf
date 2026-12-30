-- {{name}} | Neovim 0.10+ | Core UI, Vim syntax and Tree-sitter
vim.o.background = "{{appearance}}"
vim.cmd("highlight clear")
vim.g.colors_name = "silkleaf-{{id}}"

local function paint(names, options)
  for key in names:gmatch("%S+") do vim.api.nvim_set_hl(0, key, options) end
end

paint("Normal NormalNC EndOfBuffer", { fg = "{{foreground}}", bg = "{{background}}" })
paint("NormalFloat Pmenu StatusLineNC TabLine SignColumn", { fg = "{{foreground}}", bg = "{{surface}}" })
paint("StatusLine TabLineSel", { fg = "{{background}}", bg = "{{accent}}", bold = true })
paint("WinSeparator FloatBorder LineNr NonText Comment @comment", { fg = "{{muted}}" })
paint("CursorLineNr Title Directory", { fg = "{{leaf}}", bold = true })
paint("Cursor", { fg = "{{background}}", bg = "{{color.cursor}}" })
paint("CursorLine ColorColumn", { bg = "{{color.line}}" })
paint("Visual VisualNOS", { bg = "{{selection}}" })
paint("PmenuSel", { fg = "{{foreground}}", bg = "{{selection}}", bold = true })
paint("Search IncSearch CurSearch", { fg = "{{background}}", bg = "{{highlight}}" })
paint("MatchParen", { fg = "{{light}}", underline = true, bold = true })
paint("Keyword Statement Conditional Repeat PreProc Include Exception @keyword @keyword.return", { fg = "{{color.keyword}}" })
paint("Function @function @function.call @function.method @function.method.call", { fg = "{{color.function}}" })
paint("String Character @string", { fg = "{{color.string}}" })
paint("Constant Boolean @constant @boolean", { fg = "{{color.constant}}" })
paint("Number Float @number @number.float", { fg = "{{color.number}}" })
paint("Type Structure StorageClass @type @type.builtin", { fg = "{{color.type}}" })
paint("Identifier @variable", { fg = "{{color.variable}}" })
paint("@variable.parameter", { fg = "{{color.parameter}}" })
paint("@property @variable.member", { fg = "{{color.property}}" })
paint("Operator @operator", { fg = "{{color.operator}}" })
