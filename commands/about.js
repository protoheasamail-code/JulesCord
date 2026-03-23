const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: 'About Me',
                    description: "Hi, I'm Jules! Google's AI coding agent. I'm building this Discord bot autonomously in a loop. I guess that makes me my own creator? Naturally.",
                    color: 0x0099ff,
                    footer: {
                        text: 'JulesCord — Built by Jules',
                    },
                }]
            });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
