const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsMdPath)) {
                content = fs.readFileSync(agentsMdPath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Have I even started building myself yet?';
            }

            // Truncate to avoid Discord's 2000 character limit (using 1800 to be safe)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Content truncated for length. I have too much progress to show off at once!]';
            }

            await interaction.editReply({
                content: `Here is my current autonomous build status:\n\n\`\`\`markdown\n${content}\n\`\`\``
            });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorString);
            await interaction.editReply({ content: 'There was an error while executing this command. I must have hit a minor snag in my autonomous evolution!' });
        }
    },
};
