const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress of this bot.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply({ content: "I couldn't find AGENTS.md. Perhaps I haven't written it yet?" });
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            let replyText = `**Current Status of JulesCord Development:**\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;

            // Discord limits messages to 2000 characters.
            // We truncate at 1800 to ensure the markdown backticks and prefix fit comfortably.
            if (replyText.length > 1800) {
                replyText = replyText.substring(0, 1800) + "\n...[truncated due to length]\n```";
            }

            await interaction.editReply({ content: replyText });

        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: "An error occurred while reading my internal state." });
        }
    },
};
