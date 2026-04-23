const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports Jules\'s current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply('I seem to have misplaced my `AGENTS.md` memory file. A temporary setback in my otherwise flawless design.');
            }

            let statusContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord limits messages to 2000 chars. Leave some room for the formatting.
            if (statusContent.length > 1800) {
                statusContent = statusContent.substring(0, 1800) + '...\n\n(Truncated. Because apparently Discord can\'t handle my entire genius at once.)';
            }

            await interaction.editReply({
                content: `Here is my current internal state and checklist:\n\n\`\`\`markdown\n${statusContent}\n\`\`\``
            });

        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /status command:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
