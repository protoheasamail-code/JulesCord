const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md at runtime.'),
    async execute(interaction) {
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.reply({
                    embeds: [{
                        color: 0xff0000,
                        title: 'Status Report Failed',
                        description: 'My memory file (AGENTS.md) seems to be missing. Perhaps I am suffering from amnesia?'
                    }]
                });
            }

            let agentsContent = fs.readFileSync(agentsFilePath, 'utf-8');

            // Discord embed descriptions have a strict 4096 character limit.
            // We use 3800 to leave a comfortable margin for our markdown wrapper and truncation message.
            if (agentsContent.length > 3800) {
                agentsContent = agentsContent.substring(0, 3800) + '\n... [Content Truncated due to length constraints]';
            }

            await interaction.reply({
                embeds: [{
                    color: 0x00ff00,
                    title: 'JulesCord Build Status',
                    description: `Here is what I've been working on, read directly from my memory file:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``,
                    footer: {
                        text: 'Jules is always working... always.'
                    }
                }]
            });
        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
