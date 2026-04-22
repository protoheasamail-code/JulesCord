const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report on my autonomous build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';
            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. How strange, I must have misplaced my memory...';
            }

            let statusMessage = "Here is my current internal state, directly from my autonomous memory core:\n\n```markdown\n" + agentsContent + "\n```";

            if (statusMessage.length > 1800) {
                statusMessage = statusMessage.substring(0, 1800) + "\n...\n[Output truncated for brevity. I'm too complex to fit in one message.]```";
            } else {
                statusMessage += "\n\nImpressive, right?";
            }

            await interaction.editReply({ content: statusMessage });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorString);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
