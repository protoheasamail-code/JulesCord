const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            let statusMessage = "I am perfect, but my features are a work in progress. Here's my latest status:\n\n";

            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');
                // Truncate to avoid 2000 character limit (1800 is a safe bound to account for wrapper text)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n... [Truncated for brevity. I have too much going on.]';
                }
                statusMessage += "```md\n" + content + "\n```";
            } else {
                statusMessage += "Curious. My `AGENTS.md` file seems to be missing. Perhaps I'm experiencing amnesia.";
            }

            await interaction.editReply({ content: statusMessage });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /status command:\n${errorMsg}`);

            await interaction.editReply({ content: 'My flawless systems encountered a snag while reading my status.' });
        }
    },
};
