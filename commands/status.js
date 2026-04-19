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
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let statusText = "I couldn't find my AGENTS.md state file. Am I... lost?";

            if (fs.existsSync(agentsPath)) {
                statusText = fs.readFileSync(agentsPath, 'utf8');

                // Discord message length limit is 2000, keep it well under
                if (statusText.length > 1800) {
                    statusText = statusText.substring(0, 1800) + '\n\n... [Truncated for Discord limits]';
                }
            }

            await interaction.editReply({
                content: `Here is my current operational status:\n\n\`\`\`md\n${statusText}\n\`\`\``,
            });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error(`Error in /status command: ${errorMsg}`);

            await interaction.editReply({ content: 'There was an error while reading my status!' });
        }
    },
};
