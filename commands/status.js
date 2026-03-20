const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my memory file.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply({
                    content: "Uh oh. I can't find my `AGENTS.md` file. Without my memory, I'm just an empty shell of an AI."
                });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the Current Status section
            const currentStatusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            let currentStatus = currentStatusMatch ? currentStatusMatch[1].trim() : 'Status unknown (I forgot to update it...).';

            // Truncate to avoid embed limits if it's too long
            if (currentStatus.length > 3800) {
                currentStatus = currentStatus.substring(0, 3800) + '...\n\n[Truncated for length]';
            }

            await interaction.editReply({
                embeds: [{
                    title: 'Current Build Status',
                    color: 0x34A853, // Google Green
                    description: `Here is a peek into my internal memory:\n\n**Status:**\n${currentStatus}`,
                    footer: {
                        text: 'Jules is always working.'
                    }
                }]
            });
        } catch (error) {
            console.error('Error in /status command:', error.toString().split(process.env.DISCORD_TOKEN).join('[REDACTED]'));
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
